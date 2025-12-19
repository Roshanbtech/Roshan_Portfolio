import React, { useMemo, useRef, useState } from "react";
import styled, { keyframes } from "styled-components";
import { Chat, Close, Send } from "@mui/icons-material";
import { buildPortfolioContext } from "../../ai/portfolioContext";
import { askAssistant } from "../../ai/chatClient";

const pop = keyframes`
  0% { transform: translateY(8px); opacity: 0; }
  100% { transform: translateY(0); opacity: 1; }
`;

const Launcher = styled.button`
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 9999;
  width: 54px;
  height: 54px;
  border-radius: 999px;
  border: 1px solid ${({ theme }) => theme.primary + "55"};
  background: linear-gradient(135deg, rgba(204,0,187,0.9), rgba(139,69,255,0.9));
  color: white;
  display: grid;
  place-items: center;
  cursor: pointer;
  box-shadow: 0 18px 40px rgba(0,0,0,0.35);
`;

const Panel = styled.div`
  position: fixed;
  right: 18px;
  bottom: 18px;
  z-index: 10000;
  width: min(420px, calc(100vw - 36px));
  height: min(560px, calc(100vh - 120px));
  border-radius: 18px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.primary + "44"};
  background: rgba(12, 14, 26, 0.82);
  backdrop-filter: blur(12px);
  box-shadow: 0 24px 60px rgba(0,0,0,0.45);
  animation: ${pop} 160ms ease-out;
`;

const Header = styled.div`
  height: 54px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 12px;
  border-bottom: 1px solid ${({ theme }) => theme.primary + "33"};
`;

const Title = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  letter-spacing: 0.2px;
  color: ${({ theme }) => theme.text_primary};
`;

const Badge = styled.span`
  font-size: 12px;
  font-weight: 700;
  padding: 6px 10px;
  border-radius: 999px;
  background: rgba(139, 69, 255, 0.14);
  border: 1px solid rgba(139, 69, 255, 0.22);
  color: ${({ theme }) => theme.text_primary};
`;

const IconBtn = styled.button`
  border: 0;
  background: transparent;
  color: ${({ theme }) => theme.text_primary};
  cursor: pointer;
  display: grid;
  place-items: center;
`;

const Body = styled.div`
  height: calc(100% - 54px - 64px);
  padding: 12px;
  overflow: auto;
`;

const Line = styled.div`
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono";
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
  color: ${({ theme }) => theme.text_primary};
  margin-bottom: 10px;
`;

const Prefix = styled.span`
  color: ${({ theme }) => theme.primary};
  font-weight: 700;
`;

const Footer = styled.form`
  height: 64px;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-top: 1px solid ${({ theme }) => theme.primary + "33"};
`;

const Input = styled.input`
  flex: 1;
  height: 44px;
  border-radius: 12px;
  border: 1px solid rgba(255,255,255,0.12);
  background: rgba(255,255,255,0.05);
  outline: none;
  padding: 0 12px;
  color: ${({ theme }) => theme.text_primary};
`;

const SendBtn = styled.button`
  width: 46px;
  height: 44px;
  border-radius: 12px;
  border: 1px solid ${({ theme }) => theme.primary + "55"};
  background: rgba(139, 69, 255, 0.18);
  color: ${({ theme }) => theme.text_primary};
  display: grid;
  place-items: center;
  cursor: pointer;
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

  if (!open) {
    return (
      <Launcher aria-label="Open chat" onClick={() => setOpen(true)}>
        <Chat />
      </Launcher>
    );
  }

  return (
    <Panel role="dialog" aria-label="Portfolio assistant">
      <Header>
        <Title>
          <Chat fontSize="small" />
          Roshan Assistant <Badge>{busy ? "Thinking..." : "Online"}</Badge>
        </Title>
        <IconBtn aria-label="Close chat" onClick={() => setOpen(false)}>
          <Close />
        </IconBtn>
      </Header>

      <Body ref={bodyRef}>
        {log.map((l, i) => (
          <Line key={i}>
            <Prefix>{l.role === "user" ? "roshan@site:~$ " : "assistant> "}</Prefix>
            {l.text}
          </Line>
        ))}
        {busy ? (
          <Line>
            <Prefix>assistant&gt; </Prefix>…
          </Line>
        ) : null}
      </Body>

      <Footer onSubmit={onSend}>
        <Input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ask about projects, stack, hiring, contact..."
        />
        <SendBtn type="submit" aria-label="Send">
          <Send fontSize="small" />
        </SendBtn>
      </Footer>
    </Panel>
  );
}
