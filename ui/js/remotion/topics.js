/* The list of topics of /remotion, as pure rules (no DOM): the search, the filters, the order (the paging is the shared pager).
   Used by ui/js/remotion/page-list.js and tested by node tests/topics.test.js. */

const TOPIC_SORTS = { updated: "Last changed", created: "Last created", name: "Name A-Z", stage: "Needs action first" };
const TOPIC_STATUSES = { all: "All", draft: "Draft", story: "Story", checked: "Checked", rendered: "Rendered" };
const TOPIC_DEFAULT = { q: "", status: "all", need: false, dur: 0, music: "", look: "", sort: "updated" };

// a topic needs a move from the person when the backend's next step (chip.key) is not "already rendered and current" or "not ready"
const topicNeedsAction = (p) => !["done", "blocked"].includes((p.chip || {}).key);

const topicText = (p) => `${p.topic} ${p.title} ${p.id} ${p.composition}`.toLowerCase();

// every topic that matches the search and ALL filters, in the chosen order (a tie falls back to newest changed)
function filterTopics(list, ui) {
  const u = { ...TOPIC_DEFAULT, ...ui }, needle = String(u.q).trim().toLowerCase();
  const recent = (a, b) => (b.updated || 0) - (a.updated || 0);
  const order = {
    updated: recent,
    created: (a, b) => (b.created || 0) - (a.created || 0) || recent(a, b),
    name: (a, b) => String(a.title || a.topic).localeCompare(String(b.title || b.topic), "id") || recent(a, b),
    stage: (a, b) => topicNeedsAction(b) - topicNeedsAction(a) || recent(a, b),
  }[u.sort] || recent;
  return list
    .filter((p) => !needle || topicText(p).includes(needle))
    .filter((p) => u.status === "all" || p.status === u.status)
    .filter((p) => !u.need || topicNeedsAction(p))
    .filter((p) => !u.dur || p.duration === u.dur)
    .filter((p) => !u.music || p.music === u.music)
    .filter((p) => !u.look || p.look === u.look)
    .sort(order);
}

// is anything other than the order narrowing the list (the "Clear filters" button shows then)
const topicFiltered = (ui) => { const u = { ...TOPIC_DEFAULT, ...ui }; return !!(u.q.trim() || u.status !== "all" || u.need || u.dur || u.music || u.look); };

if (typeof module !== "undefined" && module.exports) Object.assign(module.exports, { filterTopics, topicFiltered, topicNeedsAction, TOPIC_SORTS, TOPIC_STATUSES, TOPIC_DEFAULT });
