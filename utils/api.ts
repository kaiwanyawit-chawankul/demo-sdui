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
  const fallbackLayouts: Record<string, UIScreen> = {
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

  try {
    const response = await fetch('https://demo-sdui.tiiny.site/sample.json');
    if (!response.ok) {
      throw new Error('Failed to fetch layouts');
    }
    const layouts = await response.json();
    return layouts[screen] || layouts.home;
  } catch (error) {
    console.warn('Failed to fetch remote layouts, using fallback:', error);
    return fallbackLayouts[screen] || fallbackLayouts.home;
  }
}
