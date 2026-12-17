"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { deleteJson, isApiConfigured, postJson } from "../api-client";
const STORAGE_KEY = "sharjeel-portfolio-assistant";
const LEGACY_WELCOME_PREFIX = "Hi! I'm your AI portfolio assistant.";
const WHATSAPP_URL = "https://wa.me/923259579107";
const EMAIL_URL = "mailto:teckysolutions360@gmail.com";
const MARKDOWN_PLUGINS = [remarkGfm];
const MARKDOWN_COMPONENTS = {
  a({ href, children }) {
    const external = /^https?:\/\//i.test(href || "");
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer" : undefined}
      >
        {children}
      </a>
    );
  },
};
const SCREEN_READER_MARKDOWN_COMPONENTS = {
  a({ children }) {
    return <span>{children}</span>;
  },
};
const WELCOME = {
  role: "model",
  content:
    "Hi! I'm Sharjeel's website, software, and online-business assistant. 👋\n\nI can help diagnose a problem or plan a website project by asking a few questions, recommending a platform and tools, and estimating a cost. I'll also help with practical next steps and questions about Sharjeel's work. If you'd like, I can prepare a problem-and-solution summary for Sharjeel; you'll review and confirm it before anything is sent.\n\nWhat are you trying to solve or build?",
};
const SUGGESTIONS = [
  "My website is loading slowly. How should I troubleshoot it?",
  "Customers visit my store but don't complete checkout.",
  "I'm getting an error in my web app. What should I check?",
  "Help me plan a website for my business.",
  "What services do you offer?",
  "Show me projects related to my problem.",
  "Find website design inspiration.",
  "Schedule a meeting.",
];

function AssistantText({ content, animated, markdown, messageListRef, shouldAutoScrollRef }) {
  const [visibleContent, setVisibleContent] = useState(() => animated ? "" : content);

  useEffect(() => {
    if (!animated) {
      setVisibleContent(content);
      return;
    }

    const words = content.match(/\S+\s*/g) || [content];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisibleContent(content);
      return;
    }

    let wordIndex = 0;
    const interval = window.setInterval(() => {
      wordIndex += 1;
      setVisibleContent(words.slice(0, wordIndex).join(""));
      if (wordIndex >= words.length) window.clearInterval(interval);
    }, 24);

    return () => window.clearInterval(interval);
  }, [animated, content]);

  useEffect(() => {
    const messageList = messageListRef.current;
    if (messageList && shouldAutoScrollRef.current) {
      messageList.scrollTop = messageList.scrollHeight;
    }
  }, [messageListRef, shouldAutoScrollRef, visibleContent]);

  return (
    <>
      <div
        className={markdown ? "assistant-markdown" : "assistant-plain-text"}
        aria-hidden={animated}
      >
        {markdown ? (
          <ReactMarkdown remarkPlugins={MARKDOWN_PLUGINS} components={MARKDOWN_COMPONENTS}>
            {visibleContent}
          </ReactMarkdown>
        ) : (
          <p>{visibleContent}</p>
        )}
      </div>
      {animated && (
        <div className="assistant-screen-reader-only">
          {markdown ? (
            <ReactMarkdown
              remarkPlugins={MARKDOWN_PLUGINS}
              components={SCREEN_READER_MARKDOWN_COMPONENTS}
            >
              {content}
            </ReactMarkdown>
          ) : content}
        </div>
      )}
    </>
  );
}

function DirectContactLinks() {
  return (
    <nav className="assistant-direct-contact" aria-label="Contact Sharjeel directly">
      <span>Prefer direct contact?</span>
      <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
      <a href={EMAIL_URL}>Email</a>
    </nav>
  );
}

function ProjectCards({ projects }) {
  if (!projects?.length) return null;
  return (
    <div className="assistant-cards">
      {projects.map((project) => (
        <article className="assistant-project-card" key={project.id}>
          <img src={project.image_url} alt="" loading="lazy" />
          <div>
            <span className="assistant-card-label">Portfolio project</span>
            <h4>{project.title}</h4>
            <p>{project.description}</p>
            <div className="assistant-card-tags">
              {project.technologies.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
            {project.project_url && (
              <a href={project.project_url} target="_blank" rel="noreferrer">Live project ↗</a>
            )}
            {project.github_url && (
              <a href={project.github_url} target="_blank" rel="noreferrer">GitHub ↗</a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

function InspirationCards({ search, onStartProject }) {
  const analysis = search?.ai_analysis || [];
  if (!analysis.length) {
    return search ? <p className="assistant-empty-results">I couldn&apos;t find suitable references this time. Try a more specific category or style.</p> : null;
  }
  return (
    <div className="assistant-cards">
      <p className="assistant-card-label">External inspiration · not Sharjeel&apos;s work</p>
      {analysis.map((site) => (
        <article className="assistant-inspiration-card" key={site.website_url}>
          <div className="assistant-inspiration-heading">
            <div className="assistant-favicon" aria-hidden="true">{site.website_name.slice(0, 1)}</div>
            <div>
              <span className="assistant-card-label">{site.website_category} · Reference</span>
              <h4>{site.website_name}</h4>
            </div>
          </div>
          <p>{site.description}</p>
          <p><strong>Why it matches:</strong> {site.relevance_reason}</p>
          {site.matching_features?.length > 0 && (
            <div className="assistant-card-tags">
              {site.matching_features.map((feature) => <span key={feature}>{feature}</span>)}
            </div>
          )}
          <a href={site.website_url} target="_blank" rel="noreferrer">
            Visit original website ↗
          </a>
        </article>
      ))}
      <article className="assistant-plan-card">
        <span className="assistant-card-label">A possible plan for your website</span>
        {search.recommended_pages?.length > 0 && <p><strong>Pages:</strong> {search.recommended_pages.join(", ")}</p>}
        {search.recommended_features?.length > 0 && <p><strong>Features:</strong> {search.recommended_features.join(", ")}</p>}
        {search.suggested_ui_ux_style && <p><strong>Style:</strong> {search.suggested_ui_ux_style}</p>}
        {search.suggested_tech_stack?.length > 0 && <p><strong>Possible stack:</strong> {search.suggested_tech_stack.join(", ")}</p>}
        {search.project_complexity && <p><strong>Complexity:</strong> {search.project_complexity}</p>}
      </article>
      <button className="assistant-primary-button" type="button" onClick={onStartProject}>
        Help me build a website inspired by these examples
      </button>
    </div>
  );
}

function LeadForm({ initialValues, inspirationUrls, busy, onClose, onSubmit }) {
  const [values, setValues] = useState(() => ({
    name: initialValues?.name || "",
    email: initialValues?.email || "",
    company: initialValues?.company || "",
    project_requirements: initialValues?.project_requirements || "",
    budget: initialValues?.budget || "",
    timeline: initialValues?.timeline || "",
    additional_notes: initialValues?.additional_notes || "",
  }));
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  function update(event) {
    setValues((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }
    onSubmit(values, setError);
  }

  return (
    <form className="assistant-form" onSubmit={handleSubmit}>
      <div className="assistant-form-heading">
        <div><span className="assistant-card-label">Summary to Sharjeel · step {step + 1} of 4</span>        <h3>{step === 3 ? "Review before sending" : step === 0 ? "Describe the problem" : "Send Sharjeel a summary"}</h3></div>
        <button type="button" className="assistant-icon-button" aria-label="Close inquiry form" onClick={onClose}>×</button>
      </div>
      {step === 0 && (
        <>
          <label>Problem and desired outcome<textarea name="project_requirements" value={values.project_requirements} onChange={update} required minLength={10} maxLength={5000} rows={3} /></label>
          <button className="assistant-primary-button" type="submit">Continue <span aria-hidden="true">→</span></button>
        </>
      )}
      {step === 1 && (
        <>
          <label>Name<input name="name" value={values.name} onChange={update} required maxLength={300} /></label>
          <label>Email<input name="email" type="email" value={values.email} onChange={update} required maxLength={320} /></label>
          <label>Company (optional)<input name="company" value={values.company} onChange={update} maxLength={200} /></label>
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(0)}>Back</button>
            <button className="assistant-primary-button" type="submit">Continue</button>
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <div className="assistant-form-row">
            <label>Budget or constraints<input name="budget" value={values.budget} onChange={update} maxLength={200} placeholder="Optional" /></label>
            <label>Timeline or urgency<input name="timeline" value={values.timeline} onChange={update} maxLength={200} placeholder="Optional" /></label>
          </div>
          <label>Suggested solution or extra context<textarea name="additional_notes" value={values.additional_notes} onChange={update} maxLength={2000} rows={2} /></label>
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(1)}>Back</button>
            <button className="assistant-primary-button" type="submit">Review summary <span aria-hidden="true">→</span></button>
          </div>
        </>
      )}
      {step === 3 && (
        <>
          <div className="assistant-review">
            <p><strong>{values.name}</strong> · {values.email}</p>
            <p><strong>Problem / goal:</strong> {values.project_requirements}</p>
            {values.additional_notes && <p><strong>Suggested solution / notes:</strong> {values.additional_notes}</p>}
            {values.company && <p>Company: {values.company}</p>}
            {values.budget && <p>Budget: {values.budget}</p>}
            {values.timeline && <p>Timeline: {values.timeline}</p>}
            {inspirationUrls.length > 0 && <p>Includes {inspirationUrls.length} inspiration reference(s).</p>}
          </div>
          <p className="assistant-consent-note">This sends your problem, the suggested solution, and your contact details to Sharjeel. Nothing is sent until you confirm.</p>
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(0)}>Edit</button>
            <button className="assistant-primary-button" type="submit" disabled={busy}>Send summary to Sharjeel</button>
          </div>
        </>
      )}
      {error && <p className="assistant-form-error" role="alert">{error}</p>}
    </form>
  );
}

function MeetingForm({ busy, onClose, onSubmit }) {
  const [values, setValues] = useState({ name: "", email: "", meeting_topic: "", preferred_date: "", preferred_time: "" });
  const [availableSlots, setAvailableSlots] = useState([]);
  const [timeZone, setTimeZone] = useState("");
  const [calendarConfigured, setCalendarConfigured] = useState(false);
  const [availabilityChecked, setAvailabilityChecked] = useState(false);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  async function checkAvailability() {
    setError("");
    setAvailableSlots([]);
    setAvailabilityChecked(false);
    try {
      const result = await postJson("/meetings/availability", { preferred_date: values.preferred_date });
      setCalendarConfigured(result.calendar_configured);
      setAvailableSlots(result.available_slots || []);
      setTimeZone(result.time_zone || "");
      setAvailabilityChecked(true);
      if (result.calendar_configured && result.available_slots?.length === 0) {
        setError("No available times were returned for that date. Try another date.");
      }
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (step < 3) {
      if (calendarConfigured && !availableSlots.includes(values.preferred_time)) {
        if (step === 2) {
          setError("Choose one of the available times before continuing.");
          return;
        }
      }
      setStep((current) => current + 1);
      return;
    }
    onSubmit(values, setError);
  }

  return (
    <form className="assistant-form" onSubmit={handleSubmit}>
      <div className="assistant-form-heading">
        <div><span className="assistant-card-label">Consultation · step {step + 1} of 4</span><h3>{step === 3 ? "Review meeting request" : "Request a meeting"}</h3></div>
        <button type="button" className="assistant-icon-button" aria-label="Close meeting form" onClick={onClose}>×</button>
      </div>
      {step === 0 && (
        <>
          <label>Name<input name="name" value={values.name} onChange={(event) => setValues({ ...values, name: event.target.value })} required maxLength={300} /></label>
          <label>Email<input type="email" name="email" value={values.email} onChange={(event) => setValues({ ...values, email: event.target.value })} required /></label>
          <button className="assistant-primary-button" type="submit">Continue</button>
        </>
      )}
      {step === 1 && (
        <>
          <label>What would you like to discuss?<textarea name="meeting_topic" value={values.meeting_topic} onChange={(event) => setValues({ ...values, meeting_topic: event.target.value })} required minLength={5} maxLength={2000} rows={2} /></label>
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(0)}>Back</button>
            <button className="assistant-primary-button" type="submit">Continue</button>
          </div>
        </>
      )}
      {step === 2 && (
        <>
          <div className="assistant-form-row">
            <label>Preferred date<input type="date" name="preferred_date" value={values.preferred_date} min={new Date().toISOString().slice(0, 10)} onChange={(event) => { setValues({ ...values, preferred_date: event.target.value, preferred_time: "" }); setAvailabilityChecked(false); }} required /></label>
            {availabilityChecked && calendarConfigured ? (
              <label>Available time<select name="preferred_time" value={values.preferred_time} onChange={(event) => setValues({ ...values, preferred_time: event.target.value })} required><option value="">Choose a slot</option>{availableSlots.map((slot) => <option value={slot} key={slot}>{slot}</option>)}</select></label>
            ) : (
              <label>Preferred time<input type="time" name="preferred_time" value={values.preferred_time} onChange={(event) => setValues({ ...values, preferred_time: event.target.value })} required /></label>
            )}
          </div>
          <button type="button" className="assistant-secondary-button" onClick={checkAvailability} disabled={!values.preferred_date}>Check calendar availability</button>
          {availabilityChecked && calendarConfigured && timeZone && <p className="assistant-consent-note">All times shown in {timeZone}.</p>}
          {availabilityChecked && !calendarConfigured && <p className="assistant-consent-note">Live calendar is not configured. This will be a meeting request, not a confirmed booking ({timeZone || "local time"}).</p>}
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(1)}>Back</button>
            <button className="assistant-primary-button" type="submit">Review request <span aria-hidden="true">→</span></button>
          </div>
        </>
      )}
      {step === 3 && (
        <>
          <div className="assistant-review">
            <p><strong>{values.name}</strong> · {values.email}</p>
            <p>{values.meeting_topic}</p>
            <p>{values.preferred_date} at {values.preferred_time}</p>
          </div>
          <p className="assistant-consent-note">{calendarConfigured ? "Confirming submits this request for a live booking. The meeting is only confirmed if Google Calendar accepts it." : "Confirming sends a meeting request. It will not be booked automatically."}</p>
          <div className="assistant-form-actions">
            <button type="button" className="assistant-secondary-button" onClick={() => setStep(0)}>Edit</button>
            <button className="assistant-primary-button" type="submit" disabled={busy}>Confirm request</button>
          </div>
        </>
      )}
      {error && <p className="assistant-form-error" role="alert">{error}</p>}
    </form>
  );
}

export default function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [sessionId, setSessionId] = useState("");
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [activeForm, setActiveForm] = useState("");
  const [notice, setNotice] = useState("");
  const [leadDraft, setLeadDraft] = useState(null);
  const messageListRef = useRef(null);
  const shouldAutoScrollRef = useRef(true);
  const composerInputRef = useRef(null);
  const leadIdempotencyKey = useRef("");
  const meetingIdempotencyKey = useRef("");

  const inspirationUrls = useMemo(
    () => [...new Set(messages.flatMap((message) => [
      ...(message.websiteSearch?.search_results?.map((site) => site.url) || []),
      ...(message.leadDraft?.inspiration_urls || []),
    ]))].slice(0, 5),
    [messages]
  );

  useEffect(() => {
    const messageList = messageListRef.current;
    if (open && messageList && shouldAutoScrollRef.current) {
      messageList.scrollTop = messageList.scrollHeight;
    }
  }, [activeForm, error, messages, notice, open, sending]);

  useEffect(() => {
    const textarea = composerInputRef.current;
    if (!textarea) return;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 112)}px`;
  }, [input]);

  useEffect(() => {
    function handleOpenAssistant(event) {
      shouldAutoScrollRef.current = true;
      setOpen(true);
      if (typeof event.detail?.prompt === "string" && event.detail.prompt) {
        setInput(event.detail.prompt);
      }
    }

    window.addEventListener("portfolio-assistant:open", handleOpenAssistant);
    return () => window.removeEventListener("portfolio-assistant:open", handleOpenAssistant);
  }, []);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "{}");
      if (saved.sessionId) setSessionId(saved.sessionId);
      if (Array.isArray(saved.messages) && saved.messages.length) {
        const messages = saved.messages.map((message, index) =>
          index === 0 && message?.role === "model" &&
            typeof message.content === "string" &&
            message.content.startsWith(LEGACY_WELCOME_PREFIX)
            ? WELCOME
            : message
        );
        setMessages(messages);
      }
    } catch {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  useEffect(() => {
    if (!sessionId) return;
    const savedMessages = messages.map(({ animated, ...message }) => message);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ sessionId, messages: savedMessages }));
  }, [sessionId, messages]);

  async function sendMessage(text = input) {
    const message = text.trim();
    if (!message || sending) return;
    shouldAutoScrollRef.current = true;
    const nextSessionId = sessionId || crypto.randomUUID();
    const previousMessages = messages;
    const userMessage = { role: "user", content: message };
    setSessionId(nextSessionId);
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setError("");
    setNotice("");
    setSending(true);
    try {
      const history = previousMessages
        .filter((item) => item.role === "user" || item.role === "model")
        .slice(-20)
        .map(({ role, content }) => ({ role, content }));
      const result = await postJson("/chat", {
        session_id: nextSessionId,
        message,
        history: history.filter((item) => item.content !== WELCOME.content),
      });
      setMessages((current) => [
        ...current,
        {
          role: "model",
          content: result.answer,
          animated: true,
          projects: result.portfolio_projects,
          websiteSearch: result.website_search,
          leadDraft: result.lead_draft?.ready ? result.lead_draft.lead_draft : null,
        },
      ]);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSending(false);
    }
  }

  function handleMessageListScroll(event) {
    const messageList = event.currentTarget;
    shouldAutoScrollRef.current =
      messageList.scrollHeight - messageList.scrollTop - messageList.clientHeight < 80;
  }

  function handleComposerKeyDown(event) {
    if (
      event.key !== "Enter" ||
      event.shiftKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.altKey
    ) {
      return;
    }

    event.preventDefault();
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229 || event.repeat) return;
    sendMessage();
  }

  function toggleAssistant() {
    if (!open) shouldAutoScrollRef.current = true;
    setOpen((current) => !current);
  }

  async function clearConversation() {
    const previousSessionId = sessionId;
    const nextSessionId = crypto.randomUUID();
    setSessionId(nextSessionId);
    setMessages([WELCOME]);
    setError("");
    setNotice("");
    setActiveForm("");
    setLeadDraft(null);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ sessionId: nextSessionId, messages: [WELCOME] }));
    if (previousSessionId && isApiConfigured()) {
      try {
        await deleteJson(`/conversations/${previousSessionId}`);
      } catch {
        setNotice("This conversation was cleared on this device, but the saved server copy could not be deleted.");
      }
    }
  }

  async function submitLead(values, setFormError) {
    setSending(true);
    try {
      if (!leadIdempotencyKey.current) leadIdempotencyKey.current = crypto.randomUUID();
      const result = await postJson("/leads", {
        ...values,
        idempotency_key: leadIdempotencyKey.current,
        confirmed: true,
        inspiration_urls: inspirationUrls,
      });
      leadIdempotencyKey.current = "";
      setActiveForm("");
      setLeadDraft(null);
      const ownerNotificationSent = result.owner_notification_sent ?? result.email_notifications_sent ?? false;
      const visitorConfirmationSent = result.visitor_confirmation_sent ?? result.email_notifications_sent ?? false;
      setNotice(result.duplicate
        ? "This summary was already saved. No duplicate email was sent."
        : ownerNotificationSent && visitorConfirmationSent
          ? "Your summary was sent to Sharjeel, and a confirmation copy was emailed to you."
          : ownerNotificationSent
            ? "Your summary was sent to Sharjeel, but we couldn't send a confirmation copy to your email."
            : visitorConfirmationSent
              ? "Your summary was saved and a confirmation copy was emailed, but Sharjeel couldn't be notified by email. Please contact him directly if follow-up is important."
              : "Your summary was saved, but the notification emails couldn't be sent. Please contact Sharjeel directly if follow-up is important.");
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setSending(false);
    }
  }

  async function submitMeeting(values, setFormError) {
    setSending(true);
    try {
      if (!meetingIdempotencyKey.current) meetingIdempotencyKey.current = crypto.randomUUID();
      const result = await postJson("/meetings/book", {
        ...values,
        idempotency_key: meetingIdempotencyKey.current,
        confirmed: true,
      });
      meetingIdempotencyKey.current = "";
      setActiveForm("");
      setNotice(
        result.email_notifications_sent
          ? result.message
          : `${result.message} Email delivery is not configured or could not be completed.`
      );
    } catch (requestError) {
      setFormError(requestError.message);
    } finally {
      setSending(false);
    }
  }

  function chooseSuggestion(suggestion) {
    if (suggestion === "Schedule a meeting.") {
      setActiveForm("meeting");
      setError("");
      setNotice("");
      return;
    }
    if (suggestion === "I want to discuss a project.") {
      setLeadDraft(null);
      setActiveForm("lead");
      setError("");
      setNotice("");
      return;
    }
    sendMessage(suggestion);
  }

  return (
    <div className="portfolio-assistant-root">
      {open && (
        <section className="assistant-panel" id="assistant-panel" aria-label="Website, software, and business problem-solving assistant">
          <header className="assistant-header">
            <div className="assistant-avatar" aria-hidden="true">ST</div>
            <div className="assistant-title">
              <strong>Web &amp; Business Assistant</strong>
              <span><i /> Here to help</span>
            </div>
            <button className="assistant-icon-button" type="button" aria-label="Clear conversation" title="Clear conversation" onClick={clearConversation}>↺</button>
            <button className="assistant-icon-button" type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button>
          </header>
          <div
            ref={messageListRef}
            className="assistant-message-list"
            aria-live="polite"
            onScroll={handleMessageListScroll}
          >
            {messages.map((message, index) => (
              <div className={`assistant-message assistant-message-${message.role}`} key={`${index}-${message.content.slice(0, 20)}`}>
                <AssistantText
                  content={message.content}
                  animated={message.animated}
                  markdown={message.role === "model"}
                  messageListRef={messageListRef}
                  shouldAutoScrollRef={shouldAutoScrollRef}
                />
                <ProjectCards projects={message.projects} />
                <InspirationCards search={message.websiteSearch} onStartProject={() => { setLeadDraft(null); setActiveForm("lead"); }} />
                {message.leadDraft && (
                  <button
                    className="assistant-primary-button"
                    type="button"
                    onClick={() => { setLeadDraft(message.leadDraft); setActiveForm("lead"); }}
                  >
                    Review summary for Sharjeel
                  </button>
                )}
              </div>
            ))}
            {sending && <div className="assistant-typing" role="status"><span /><span /><span /><small>Thinking</small></div>}
            {error && <p className="assistant-error" role="alert">{error}</p>}
            {notice && <p className="assistant-notice" role="status">{notice}</p>}
            {messages.length === 1 && !activeForm && (
              <div className="assistant-suggestions" aria-label="Suggested questions">
                {SUGGESTIONS.map((suggestion) => (
                  <button type="button" key={suggestion} disabled={sending} onClick={() => chooseSuggestion(suggestion)}>{suggestion}</button>
                ))}
              </div>
            )}
            {activeForm === "lead" && <LeadForm initialValues={leadDraft} inspirationUrls={inspirationUrls} busy={sending} onClose={() => { setActiveForm(""); setLeadDraft(null); }} onSubmit={submitLead} />}
            {activeForm === "meeting" && <MeetingForm busy={sending} onClose={() => setActiveForm("")} onSubmit={submitMeeting} />}
          </div>
          {!activeForm && (
            <>
              <DirectContactLinks />
              <form className="assistant-composer" onSubmit={(event) => { event.preventDefault(); sendMessage(); }}>
                <textarea
                  ref={composerInputRef}
                  aria-label="Message the web and business assistant"
                  placeholder="Ask about websites, software, or online business..."
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleComposerKeyDown}
                  maxLength={2000}
                  rows={1}
                />
                <button type="submit" aria-label="Send message" disabled={sending || !input.trim()}>↑</button>
                <button type="button" className="assistant-inquiry-shortcut" onClick={() => { setLeadDraft(null); setActiveForm("lead"); }}>Send a summary</button>
                <button type="button" className="assistant-inquiry-shortcut" onClick={() => setActiveForm("meeting")}>Meeting</button>
              </form>
            </>
          )}
        </section>
      )}
      <button
        className={`assistant-launcher ${open ? "assistant-launcher-open" : ""}`}
        type="button"
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-controls="assistant-panel"
        aria-expanded={open}
        onClick={toggleAssistant}
      >
        {open ? "×" : <><span className="assistant-launcher-spark">✦</span><span>Ask AI</span></>}
      </button>
    </div>
  );
}
