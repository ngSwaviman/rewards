import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Confetti from '../components/Confetti.jsx';
import RewardLookup from '../components/RewardLookup.jsx';
import ScratchCard from '../components/ScratchCard.jsx';
import SpinWheel from '../components/SpinWheel.jsx';
import { currency, dateTime } from '../lib/format.js';
import { findSubmission, markRevealed } from '../lib/store.js';
import { CAMPAIGN } from '../lib/campaign.js';

export default function RewardReveal() {
  const { id } = useParams();
  const [submission, setSubmission] = useState(() => findSubmission(id));
  const [stage, setStage] = useState(submission?.revealedAt ? 'done' : 'choose');
  const [mode, setMode] = useState(submission?.mode || 'scratch');
  const [celebrate, setCelebrate] = useState(false);

  if (!submission) {
    return (
      <div className="page">
        <section className="page-hero">
          <div className="container">
            <span className="eyebrow eyebrow-light">Reward access</span>
            <h1>Open your reward</h1>
            <p>This reward belongs to the order you submitted. Verify your details to continue.</p>
          </div>
        </section>
        <div className="container narrow">
          <div className="card">
            <RewardLookup />
          </div>
          <p className="center muted">
            Need to submit an order first? <Link to="/submit">Start here</Link>.
          </p>
        </div>
      </div>
    );
  }

  if (submission.revealedAt && stage === 'choose') {
    return <Navigate to={`/result/${submission.id}`} replace />;
  }

  const begin = (selectedMode) => {
    const resolvedMode = CAMPAIGN.rewardMode === 'both' ? selectedMode : CAMPAIGN.rewardMode;
    const updated = markRevealed(submission.id, resolvedMode);
    setSubmission(updated);
    setMode(resolvedMode);
    setStage('animating');
  };

  const finishReveal = () => {
    setStage('done');
    setCelebrate(true);
  };

  return (
    <div className="page reveal-page">
      <Confetti active={celebrate} />
      <section className="reveal-hero">
        <div className="container narrow">
          <span className="eyebrow eyebrow-light">Order {submission.orderId}</span>
          <h1>
            {stage === 'done'
              ? 'Congratulations! Your reward has been unlocked.'
              : 'Your surprise is ready'}
          </h1>
          <p>
            {stage === 'done'
              ? 'Show this reference when you claim on WhatsApp.'
              : 'Choose how you would like to reveal the reward drawn for your order.'}
          </p>
        </div>
      </section>

      <div className="container narrow reveal-body">
        {stage === 'choose' ? (
          <div className="card reveal-choice-card">
            {CAMPAIGN.rewardMode === 'both' ? (
              <>
                <h2>Pick your reveal</h2>
                <p className="muted center">
                  Both options reveal the same reward. Your amount was drawn when you submitted, so
                  refreshing never changes it.
                </p>
                <div className="reveal-options">
                  <button
                    type="button"
                    className="reveal-option scratch-option"
                    onClick={() => begin('scratch')}
                  >
                    <span className="reveal-option-art" aria-hidden="true">
                      <span className="mini-gold">
                        <span>SCRATCH</span>
                      </span>
                    </span>
                    <strong>Gold Scratch Card</strong>
                    <small>Drag or swipe across the gold foil to uncover your amount.</small>
                    <span className="btn btn-primary btn-sm">Reveal by scratching</span>
                  </button>

                  <button
                    type="button"
                    className="reveal-option wheel-option"
                    onClick={() => begin('wheel')}
                  >
                    <span className="reveal-option-art" aria-hidden="true">
                      <span className="mini-wheel">
                        <span>MB</span>
                      </span>
                    </span>
                    <strong>Spin the Wheel</strong>
                    <small>Give it a spin and watch it land on your reward.</small>
                    <span className="btn btn-gold btn-sm">Spin the wheel</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2>{CAMPAIGN.rewardMode === 'wheel' ? 'Spin the wheel' : 'Scratch your card'}</h2>
                <p className="muted center">
                  Your reward is already drawn and locked to order {submission.orderId}.
                </p>
                <button
                  type="button"
                  className="btn btn-gold btn-lg"
                  onClick={() => begin(CAMPAIGN.rewardMode)}
                >
                  {CAMPAIGN.rewardMode === 'wheel'
                    ? 'Reveal my wheel'
                    : 'Reveal my scratch card'}
                </button>
              </>
            )}
            <p className="fine center">One reveal per order.</p>
          </div>
        ) : null}

        {stage === 'animating' ? (
          <div className="card reveal-stage">
            {mode === 'wheel' && submission.wheelSegments?.length ? (
              <SpinWheel
                segments={submission.wheelSegments}
                winningIndex={submission.wheelIndex ?? 0}
                onFinished={finishReveal}
              />
            ) : (
              <ScratchCard
                amount={submission.rewardAmount}
                reference={submission.rewardReference}
                onRevealed={finishReveal}
              />
            )}
          </div>
        ) : null}

        {stage === 'done' ? (
          <div className="card reveal-done">
            <span className="result-badge">Reward unlocked</span>
            <strong className="result-amount">{currency(submission.rewardAmount)}</strong>
            <p className="result-caption">Congratulations! Your reward has been unlocked.</p>
            <div className="result-ref">
              <span>Reward claim reference</span>
              <strong>{submission.rewardReference}</strong>
            </div>
            <div className="reveal-done-meta">
              <span>Order {submission.orderId}</span>
              <span>{submission.platform}</span>
              <span>{dateTime(submission.revealedAt)}</span>
            </div>
            <div className="reveal-done-actions">
              <Link to={`/claim/${submission.id}`} className="btn btn-wa btn-lg btn-block">
                Claim on WhatsApp
              </Link>
              <Link to={`/result/${submission.id}`} className="btn btn-outline btn-block">
                View reward summary
              </Link>
            </div>
            <p className="fine center">
              Attach your review screenshot, 3 product photos and the received product photo in the
              WhatsApp chat so our team can verify the claim.
            </p>
          </div>
        ) : null}

        <div className="reveal-footnote">
          <p>
            Rewards are drawn once per Order ID within {currency(CAMPAIGN.reward.min)}–
            {currency(CAMPAIGN.reward.max)}. The animation only reveals the stored amount.
          </p>
          <Link to="/terms">View reward rules</Link>
        </div>
      </div>
    </div>
  );
}
