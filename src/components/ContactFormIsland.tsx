import React, { useState } from 'react';
import { CheckCircle2, Mail, Send, AlertCircle, RotateCcw } from 'lucide-react';
import { profile, type Locale } from '@/data/profile';
import { ui } from '@/data/i18n';

interface Props {
  locale: Locale;
}

type TopicKey = 'role' | 'project' | 'collab';

export default function ContactFormIsland({ locale }: Props) {
  const copy = ui[locale].contact;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<TopicKey>('role');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'ready' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const topics: Array<{ id: TopicKey; label: string }> = [
    { id: 'role', label: copy.topics.role },
    { id: 'project', label: copy.topics.project },
    { id: 'collab', label: copy.topics.collab },
  ];

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMsg = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setStatus('error');
      setErrorMsg(copy.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setStatus('error');
      setErrorMsg(copy.errorEmail);
      return;
    }

    setErrorMsg('');
    setStatus('submitting');

    // Simulated smooth micro-state; replace with fetch('/api/contact', { method: 'POST', ... })
    // when connecting Cloudflare Pages Functions + Resend.
    window.setTimeout(() => {
      setStatus('ready');
    }, 320);
  };

  const buildMailtoHref = () => {
    const topicLabel = copy.topics[topic];
    const subject = encodeURIComponent(`[Portfolio] ${topicLabel} — ${name.trim()}`);
    const body = encodeURIComponent(
      `${name.trim()} (${email.trim()})\n${topicLabel}\n\n${message.trim()}`
    );
    return `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  if (status === 'ready') {
    return (
      <div
        className="rounded-2xl p-6 sm:p-7 space-y-5"
        style={{
          backgroundColor: 'var(--bg-base)',
          border: '1px solid var(--border-strong)',
        }}
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: 'var(--status-online)' }} />
          <h3 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
            {copy.successTitle}
          </h3>
        </div>
        <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          {copy.successDesc}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a href={buildMailtoHref()} className="btn-primary text-sm">
            <Mail className="w-4 h-4" />
            <span>{copy.openMailClient}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setMessage('');
            }}
            className="btn-secondary text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{copy.resetForm}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <h3 className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
        {copy.formTitle}
      </h3>

      {/* Topic Selector Pills */}
      <fieldset className="space-y-2">
        <legend className="text-xs font-mono-tech uppercase tracking-wider font-semibold" style={{ color: 'var(--text-muted)' }}>
          {copy.topicLabel}
        </legend>
        <div className="flex flex-wrap gap-2">
          {topics.map((item) => {
            const active = topic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTopic(item.id)}
                aria-pressed={active}
                className="px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-all"
                style={{
                  backgroundColor: active ? 'var(--accent-surface)' : 'var(--bg-base)',
                  color: active ? 'var(--accent-on-surface)' : 'var(--text-secondary)',
                  border: `1px solid ${active ? 'transparent' : 'var(--border-subtle)'}`,
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {copy.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={copy.namePlaceholder}
            className="w-full px-4 py-3 rounded-xl text-sm transition-colors"
            style={{
              backgroundColor: 'var(--bg-base)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {copy.emailLabel}
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={copy.emailPlaceholder}
            className="w-full px-4 py-3 rounded-xl text-sm transition-colors"
            style={{
              backgroundColor: 'var(--bg-base)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-subtle)',
            }}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
          {copy.messageLabel}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className="w-full px-4 py-3 rounded-xl text-sm resize-y transition-colors"
          style={{
            backgroundColor: 'var(--bg-base)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-subtle)',
          }}
        />
      </div>

      {status === 'error' && errorMsg && (
        <div
          role="alert"
          className="flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium"
          style={{
            backgroundColor: 'var(--accent-secondary-soft)',
            color: 'var(--status-error)',
            border: '1px solid var(--border-strong)',
          }}
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="btn-primary w-full sm:w-auto"
      >
        <Send className="w-4 h-4" />
        <span>{status === 'submitting' ? copy.sendingBtn : copy.submitBtn}</span>
      </button>
    </form>
  );
}
