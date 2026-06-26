import { FavoriteOutline } from "@cocon-ui/icons/FavoriteOutline";
import { Button } from "/components/button";
import { Icon } from "/components/icon";
import React from "react";

export const A11yButton = () => (
  <section>
    <div>
      <Button design="outlined">
        Like
        <Icon>
          <FavoriteOutline />
        </Icon>
      </Button>
    </div>

    <div>
      <Button isLoading loadingLabel="Loading...">
        Action
      </Button>
    </div>
  </section>
);
