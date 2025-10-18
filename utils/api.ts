export interface UIComponent {
  type: "text" | "image" | "button";
  value?: string;
  url?: string;
  label?: string;
  action?: "navigate";
  target?: string;
}

export interface UIScreen {
  type: "screen";
  title: string;
  components: UIComponent[];
}

export async function fetchScreenLayout(screen: string): Promise<UIScreen> {
  const layouts: Record<string, UIScreen> = {
    home: {
      type: "screen",
      title: "Welcome",
      components: [
        { type: "text", value: "👋 Hello from Server!" },
        { type: "image", url: "https://placekitten.com/300/200" },
        {
          type: "button",
          label: "Next",
          action: "navigate",
          target: "details",
        },
      ],
    },
    details: {
      type: "screen",
      title: "Details Screen",
      components: [
        {
          type: "text",
          value: "This screen also came from the server JSON.",
        },
        {
          type: "button",
          label: "Go Back",
          action: "navigate",
          target: "home",
        },
      ],
    },
  };

  return new Promise((resolve) => {
    setTimeout(() => resolve(layouts[screen] || layouts.home), 400);
  });
}
