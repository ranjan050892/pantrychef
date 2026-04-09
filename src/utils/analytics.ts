const ANALYTICS_KEY = "pantrychef_analytics";
const MAX_EVENTS = 500;

interface AnalyticsEvent {
  type: string;
  data: Record<string, unknown>;
  ts: number;
}

function getEvents(): AnalyticsEvent[] {
  try {
    return JSON.parse(localStorage.getItem(ANALYTICS_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveEvents(events: AnalyticsEvent[]) {
  const trimmed = events.slice(-MAX_EVENTS);
  localStorage.setItem(ANALYTICS_KEY, JSON.stringify(trimmed));
}

export function trackEvent(type: string, data: Record<string, unknown> = {}) {
  const events = getEvents();
  events.push({ type, data, ts: Date.now() });
  saveEvents(events);
}

export function getUsageStats() {
  const events = getEvents();
  const recipeViews = events.filter((e) => e.type === "recipe_view");
  const searches = events.filter((e) => e.type === "search");

  const recipeCounts: Record<string, number> = {};
  recipeViews.forEach((e) => {
    const id = e.data.recipeId as string;
    recipeCounts[id] = (recipeCounts[id] || 0) + 1;
  });

  const topRecipes = Object.entries(recipeCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5)
    .map(([id, count]) => ({ id, count }));

  return {
    totalSearches: searches.length,
    totalRecipeViews: recipeViews.length,
    topRecipes,
    totalEvents: events.length,
  };
}
