import { useState } from "react";
import styled from "styled-components";
import { motion } from "framer-motion";
import { Send } from "@mui/icons-material";
import StarCanvas from "../canvas/StarsBackground";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  align-items: center;
  width: 100%;
  padding: 80px 20px;
  min-height: 100vh;
  min-height: 100dvh;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 56px 14px;
  }

  @media (max-width: 380px) {
    padding: 44px 10px;
  }

  &::before,
  &::after {
    content: "";
    position: absolute;
    border-radius: 50%;
    filter: blur(45px);
    pointer-events: none;
    z-index: 1;
  }

  &::before {
    width: 280px;
    height: 280px;
    top: 15%;
    left: -40px;
    background: radial-gradient(circle, rgba(139, 69, 255, 0.26), transparent 70%);
  }

  &::after {
    width: 240px;
    height: 240px;
    bottom: 12%;
    right: -40px;
    background: radial-gradient(circle, rgba(255, 0, 110, 0.18), transparent 70%);
  }
`;

const SectionStars = styled.div`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: 0;
  pointer-events: none;

  & > div {
    width: 100% !important;
    height: 100% !important;
  }
`;

const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 680px;
  min-width: 0;
  gap: 12px;
  z-index: 2;
`;

const Title = styled.h2`
  font-family: "Space Grotesk", "Inter", sans-serif;
  font-weight: 800;
  font-size: clamp(2.1rem, 5vw, 3.4rem);
  text-align: center;
  line-height: 1.2;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Desc = styled.p`
  font-family: "Inter", sans-serif;
  font-size: clamp(0.95rem, 2vw, 1.15rem);
  text-align: center;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_primary}CC;
  max-width: 580px;
  margin-bottom: 20px;
`;

const ContactForm = styled(motion.form)`
  width: 100%;
  max-width: 560px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 34px 30px;
  border-radius: 24px;
  background: linear-gradient(155deg, rgba(22, 27, 50, 0.56), rgba(11, 14, 28, 0.72));
  backdrop-filter: blur(22px) saturate(140%);
  -webkit-backdrop-filter: blur(22px) saturate(140%);
  border: 1px solid rgba(168, 85, 247, 0.34);
  box-shadow:
    0 24px 60px rgba(0, 0, 0, 0.48),
    0 0 28px rgba(139, 69, 255, 0.14),
    inset 0 1px 0 rgba(255, 255, 255, 0.16);

  @media (max-width: 600px) {
    padding: 24px 18px;
    border-radius: 20px;
    gap: 14px;
  }

  @media (max-width: 380px) {
    padding: 20px 14px;
    border-radius: 18px;
  }
`;

const ContactTitle = styled.h3`
  font-family: "Space Grotesk", sans-serif;
  font-size: clamp(1.35rem, 3vw, 1.75rem);
  font-weight: 700;
  text-align: center;
  margin-bottom: 4px;
  background: linear-gradient(135deg, ${({ theme }) => theme.text_primary}, ${({ theme }) => theme.primary});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  min-width: 0;
`;

const Label = styled.label`
  font-family: "Inter", sans-serif;
  font-size: 13px;
  font-weight: 600;
  color: ${({ theme }) => theme.text_primary}D9;
  margin-left: 2px;
`;

const glassField = `
  width: 100%;
  min-width: 0;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.14);
  outline: none;
  font-family: "Inter", sans-serif;
  font-size: 15px;
  border-radius: 14px;
  padding: 13px 15px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;

  &:focus {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(168, 85, 247, 0.78);
    box-shadow: 0 0 0 3px rgba(139, 69, 255, 0.22);
  }

  @media (max-width: 768px) {
    font-size: 16px;
    padding: 12px 14px;
  }
`;

const ContactInput = styled.input`
  ${glassField}
  color: ${({ theme }) => theme.text_primary};

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary}85;
  }
`;

const ContactInputMessage = styled.textarea`
  ${glassField}
  color: ${({ theme }) => theme.text_primary};
  min-height: 118px;
  resize: vertical;

  &::placeholder {
    color: ${({ theme }) => theme.text_secondary}85;
  }
`;

const ContactButton = styled(motion.button)`
  width: 100%;
  background: linear-gradient(135deg, #8b45ff 0%, #ff006e 100%);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.18);
  padding: 14px 20px;
  border-radius: 14px;
  font-family: "Space Grotesk", sans-serif;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.4px;
  cursor: pointer;
  margin-top: 4px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 12px 28px rgba(139, 69, 255, 0.32);

  &:disabled {
    opacity: 0.65;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 12px;
  font-size: 13.5px;
  font-weight: 600;
  text-align: center;
  background: ${({ $ok }) => ($ok ? "rgba(34, 197, 94, 0.14)" : "rgba(239, 68, 68, 0.14)")};
  border: 1px solid ${({ $ok }) => ($ok ? "rgba(34, 197, 94, 0.4)" : "rgba(239, 68, 68, 0.4)")};
  color: ${({ $ok }) => ($ok ? "#86efac" : "#fca5a5")};
`;

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitted(false);
    setError(null);

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData).toString(),
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        setError("Submission failed. Please try again.");
      }
    } catch {
      setError("Something went wrong.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Container id="Contact">
      <SectionStars>
        <StarCanvas />
      </SectionStars>

      <Wrapper>
        <Title>Get In Touch</Title>
        <Desc>
          Have a question or want to work together? Send me a message and I&apos;ll respond as soon as possible!
        </Desc>

        <ContactForm
          name="contact"
          method="POST"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={handleSubmit}
          initial={{ opacity: 0.01, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <input type="hidden" name="form-name" value="contact" />
          <input type="hidden" name="bot-field" />

          <ContactTitle>Let&apos;s Connect</ContactTitle>

          <FormGroup>
            <Label htmlFor="name">Your Name</Label>
            <ContactInput id="name" name="name" type="text" required placeholder="Enter your full name" />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="email">Email Address</Label>
            <ContactInput id="email" name="email" type="email" required placeholder="your.email@example.com" />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="subject">Subject</Label>
            <ContactInput id="subject" name="subject" type="text" required placeholder="What's this about?" />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="message">Message</Label>
            <ContactInputMessage id="message" name="message" required placeholder="Say hello or share your ideas!" />
          </FormGroup>

          <ContactButton
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: 1.01, y: -1 }}
            whileTap={{ scale: 0.99 }}
          >
            <Send style={{ fontSize: 17 }} />
            {isSubmitting ? "Sending..." : "Send Message"}
          </ContactButton>

          {submitted && <StatusMessage $ok>Message sent successfully!</StatusMessage>}
          {error && <StatusMessage $ok={false}>{error}</StatusMessage>}
        </ContactForm>
      </Wrapper>
    </Container>
  );
};

export default Contact;
