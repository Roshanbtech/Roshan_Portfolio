import { useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { Close, Send, Terminal } from "@mui/icons-material";
import { buildPortfolioContext } from "../../ai/portfolioContext";
import { askAssistant } from "../../ai/chatClient";
import VioletRangerCompanion from "../common/VioletRangerCompanion";

const pop = keyframes`
  0% { transform: translateY(10px) scale(0.98); opacity: 0; }
  100% { transform: translateY(0) scale(1); opacity: 1; }
`;

const blink = keyframes`
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;

const Panel = styled.div`
  position: fixed;
  right: 18px;
  bottom: calc(18px + env(safe-area-inset-bottom, 0px));
  z-index: 10000;
  width: min(460px, calc(100vw - 28px));
  height: min(560px, calc(100dvh - 108px));
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 1px solid rgba(168, 85, 247, 0.42);
  background: #0d101c;
  box-shadow:
    0 28px 70px rgba(0, 0, 0, 0.72),
    0 0 26px rgba(139, 69, 255, 0.2);
  animation: ${pop} 160ms ease-out;
  font-family: "JetBrains Mono", "Fira Code", "Courier New", ui-monospace, SFMono-Regular, monospace;
`;

const TitleBar = styled.div`
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  background: #161929;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  user-select: none;
`;

const TrafficLights = styled.div`
  display: flex;
  align-items: center;
  gap: 7px;
`;

const Dot = styled.button`
  width: 11px;
  height: 11px;
  border-radius: 50%;
  border: 0;
  padding: 0;
  cursor: pointer;
  background: ${({ $bg }) => $bg};
  opacity: 0.92;
  &:hover {
    opacity: 1;
    filter: brightness(1.1);
  }
`;

const TabBar = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  font-weight: 600;
  color: #cbd5e1;
  letter-spacing: 0.3px;
`;

const StatusPill = styled.span`
  font-size: 10.5px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 6px;
  background: ${({ $busy }) => ($busy ? "rgba(250, 204, 21, 0.14)" : "rgba(74, 222, 128, 0.12)")};
  border: 1px solid ${({ $busy }) => ($busy ? "rgba(250, 204, 21, 0.35)" : "rgba(74, 222, 128, 0.3)")};
  color: ${({ $busy }) => ($busy ? "#fde047" : "#4ade80")};
`;

const IconBtn = styled.button`
  border: 0;
  background: transparent;
  color: #94a3b8;
  cursor: pointer;
  display: grid;
  place-items: center;
  padding: 4px;
  border-radius: 6px;
  &:hover {
    color: #f8fafc;
    background: rgba(255, 255, 255, 0.08);
  }
`;

const SubBar = styled.div`
  padding: 6px 12px;
  font-size: 11px;
  color: #64748b;
  background: #111423;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Body = styled.div`
  position: relative;
  flex: 1;
  padding: 12px 14px;
  overflow-y: auto;
  background:
    repeating-linear-gradient(
      0deg,
      rgba(255, 255, 255, 0.015) 0px,
      rgba(255, 255, 255, 0.015) 1px,
      transparent 1px,
      transparent 3px
    ),
    #0b0d17;
`;

const Line = styled.div`
  font-family: "JetBrains Mono", "Fira Code", "Courier New", ui-monospace, SFMono-Regular, monospace;
  font-size: 12.5px;
  line-height: 1.65;
  white-space: pre-wrap;
  word-break: break-word;
  color: ${({ $isUser }) => ($isUser ? "#f1f5f9" : "#d8b4fe")};
  margin-bottom: 10px;
`;

const Prompt = styled.span`
  color: ${({ $isUser }) => ($isUser ? "#4ade80" : "#a855f7")};
  font-weight: 700;
`;

const CursorBlock = styled.span`
  display: inline-block;
  width: 7px;
  height: 13px;
  vertical-align: middle;
  margin-left: 4px;
  background: #a855f7;
  animation: ${blink} 1s step-end infinite;
`;

const Footer = styled.form`
  height: 54px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  background: #121526;
  border-top: 1px solid rgba(168, 85, 247, 0.25);
`;

const ShellSign = styled.span`
  color: #4ade80;
  font-weight: 700;
  font-size: 13px;
  user-select: none;
`;

const Input = styled.input`
  flex: 1;
  height: 36px;
  border-radius: 6px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.03);
  outline: none;
  padding: 0 10px;
  font-family: "JetBrains Mono", "Fira Code", "Courier New", monospace;
  font-size: 12.5px;
  color: #f8fafc;

  &::placeholder {
    color: #64748b;
  }

  &:focus {
    border-color: rgba(168, 85, 247, 0.55);
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const SendBtn = styled.button`
  width: 38px;
  height: 36px;
  border-radius: 6px;
  border: 1px solid rgba(168, 85, 247, 0.45);
  background: rgba(139, 69, 255, 0.2);
  color: #e9d5ff;
  display: grid;
  place-items: center;
  cursor: pointer;

  &:hover {
    background: rgba(139, 69, 255, 0.35);
  }
`;

export default function FloatingChat() {
  const context = useMemo(() => buildPortfolioContext(), []);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [text, setText] = useState("");
  const [log, setLog] = useState([
    { role: "bot", text: "Hi. Ask me about Roshan’s projects, skills, stack, or contact details." },
  ]);

  const bodyRef = useRef(null);

  const append = (entry) => {
    setLog((p) => [...p, entry]);
    requestAnimationFrame(() => {
      if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    });
  };

  const onSend = async (e) => {
    e.preventDefault();
    const msg = text.trim();
    if (!msg || busy) return;

    setText("");
    append({ role: "user", text: msg });

    setBusy(true);
    try {
      const reply = await askAssistant({ message: msg, context });
      append({ role: "bot", text: reply });
    } catch {
      append({ role: "bot", text: "Request failed. Please try again." });
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <VioletRangerCompanion chatOpen={open} onOpenChat={() => setOpen(true)} />

      {open ? (
        <Panel role="dialog" aria-label="Portfolio terminal assistant">
          <TitleBar>
            <TrafficLights>
              <Dot type="button" $bg="#ff5f56" aria-label="Close terminal" onClick={() => setOpen(false)} />
              <Dot type="button" $bg="#ffbd2e" aria-label="Minimize terminal" onClick={() => setOpen(false)} />
              <Dot type="button" $bg="#27c93f" aria-hidden="true" />
            </TrafficLights>

            <TabBar>
              <Terminal style={{ fontSize: 14, color: "#a855f7" }} />
              zsh — roshan-assistant
            </TabBar>

            <IconBtn aria-label="Close terminal" onClick={() => setOpen(false)}>
              <Close fontSize="small" />
            </IconBtn>
          </TitleBar>

          <SubBar>
            <span>TERMINAL • PORTFOLIO SHELL</span>
            <StatusPill $busy={busy}>{busy ? "RUNNING..." : "ONLINE"}</StatusPill>
          </SubBar>

          <Body ref={bodyRef}>
            {log.map((l, i) => (
              <Line key={i} $isUser={l.role === "user"}>
                <Prompt $isUser={l.role === "user"}>
                  {l.role === "user" ? "roshan@site:~$ " : "assistant> "}
                </Prompt>
                {l.text}
              </Line>
            ))}
            {busy ? (
              <Line $isUser={false}>
                <Prompt $isUser={false}>assistant&gt; </Prompt>
                processing
                <CursorBlock />
              </Line>
            ) : (
              <Line $isUser>
                <Prompt $isUser>roshan@site:~$ </Prompt>
                <CursorBlock />
              </Line>
            )}
          </Body>

          <Footer onSubmit={onSend}>
            <ShellSign>$</ShellSign>
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="type a question and press Enter..."
            />
            <SendBtn type="submit" aria-label="Run command">
              <Send fontSize="small" />
            </SendBtn>
          </Footer>
        </Panel>
      ) : null}
    </>
  );
}
