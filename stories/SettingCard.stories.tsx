import React from "react";
import type { StoryFn, Meta } from "@storybook/react";
import { ThemeProvider } from "styled-components";
import {
  MainLabel,
  SettingCard,
} from "../src/components/SettingCard/SettingCard";

export default {
  title: "Cards/Setting Card",
  mode: "regular",
  component: SettingCard,
} as Meta<typeof SettingCard>;

const Template: StoryFn<typeof SettingCard> = (args) => (
  <ThemeProvider theme={{ ...args }}>
    <SettingCard {...args}>
      <MainLabel>Empty Content</MainLabel>
    </SettingCard>
  </ThemeProvider>
);

export const Basic = Template.bind({});
Basic.args = {
  title: "Setting Card",
};
