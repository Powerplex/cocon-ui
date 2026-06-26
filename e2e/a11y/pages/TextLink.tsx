import { Link as LinkSVG } from "@cocon-ui/icons/Link";
import { Icon } from "/components/icon";
import { TextLink } from "/components/text-link";
import React from "react";

export const A11yTextLink = () => (
  <section>
    <p>
      You should learn more about{" "}
      <TextLink href="https://en.wikipedia.org/wiki/Kitten" target="_blank">
        kitten
      </TextLink>{" "}
      and{" "}
      <TextLink href="https://en.wikipedia.org/wiki/Puppy" target="_blank">
        puppies
      </TextLink>
      .
    </p>

    <p>
      External{" "}
      <TextLink
        href="https://en.wikipedia.org/wiki/Kitten"
        target="_blank"
        className="gap-sm"
      >
        link
        <Icon>
          <LinkSVG />
        </Icon>
      </TextLink>
      .
    </p>
  </section>
);
