"use client";
import PageWrapper from "@/components/pageWrapper";
import TallyEmbed from "@/components/tallyEmbed";

import markdown from "./contact.md";

// The ID at the end of the form's Tally share link (tally.so/r/<id>). The
// form is left out of the page while this is empty.
const TALLY_FORM_ID = "Dqd8Ab";

const ContactPage = () => {
  return (
    <PageWrapper
      pageTitle={"Contact"}
      pageMarkdown={markdown}
      isCategoryPage={true}
    >
      {TALLY_FORM_ID && (
        <TallyEmbed formId={TALLY_FORM_ID} title="Contact form" />
      )}
    </PageWrapper>
  );
};

export default ContactPage;
