import { Check } from "@cocon-ui/icons/Check";
import { PenOutline } from "@cocon-ui/icons/PenOutline";
import { Textarea, TextareaGroup } from "@cocon-ui/components/textarea";
import React from "react";

export const A11yTextarea = () => (
  <section>
    <div>
      <Textarea
        aria-label="Description"
        placeholder="Describe what you want to sell"
        rows={2}
      />
    </div>

    <div>
      <TextareaGroup>
        <TextareaGroup.LeadingIcon>
          <PenOutline />
        </TextareaGroup.LeadingIcon>

        <Textarea aria-label="Message" rows={2} />

        <TextareaGroup.TrailingIcon>
          <Check />
        </TextareaGroup.TrailingIcon>
      </TextareaGroup>
    </div>
  </section>
);
