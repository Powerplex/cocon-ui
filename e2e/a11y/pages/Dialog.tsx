import { Button } from "/components/button";
import { Dialog } from "/components/dialog";
import { FormField } from "/components/form-field";
import { Input } from "/components/input";
import React from "react";

export const A11yDialog = () => (
  <section>
    <Dialog defaultOpen>
      <Dialog.Trigger asChild>
        <Button>Create account</Button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay />

        <Dialog.Content>
          <form>
            <Dialog.Header>
              <Dialog.Title>Create account</Dialog.Title>
            </Dialog.Header>

            <Dialog.Body className="gap-lg flex flex-col">
              <FormField name="pseudo" isRequired className="flex-1">
                <FormField.Label>Pseudo</FormField.Label>
                <Input placeholder="Luke" />
              </FormField>
            </Dialog.Body>

            <Dialog.Footer className="gap-md flex justify-end">
              <Button type="submit">Submit</Button>
            </Dialog.Footer>
          </form>

          <Dialog.CloseButton aria-label="Close dialog" />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog>
  </section>
);
