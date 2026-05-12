const sampleResults = [
  {
    state: "Uttar Pradesh",
    district: "Varanasi",
    constituency: "Varanasi",
    electionType: "Lok Sabha",
    phase: "Phase 7",
    reporting: 100,
    winner: "Arvind Narayan",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Sana Qureshi",
    runnerUpParty: "INC",
    votes: 612438,
    previousVotes: 674664,
    voteShare: 54.1,
    previousVoteShare: 63.6,
    margin: 138412,
    previousMargin: 479505,
    turnout: 58.4,
    previousTurnout: 57.1,
    notaShare: 0.7,
    boothsReporting: 1909,
    totalBooths: 1909,
  },
  {
    state: "West Bengal",
    district: "South 24 Parganas",
    constituency: "Diamond Harbour",
    electionType: "Lok Sabha",
    phase: "Phase 7",
    reporting: 98,
    winner: "Anik Bandyopadhyay",
    party: "AITC",
    alliance: "Regional",
    runnerUp: "Ritwik Sen",
    runnerUpParty: "BJP",
    votes: 791402,
    previousVotes: 610431,
    voteShare: 57.8,
    previousVoteShare: 51.4,
    margin: 286104,
    previousMargin: 320594,
    turnout: 79.2,
    previousTurnout: 81.1,
    notaShare: 0.9,
    boothsReporting: 2818,
    totalBooths: 2875,
  },
  {
    state: "Maharashtra",
    district: "Pune",
    constituency: "Baramati",
    electionType: "Lok Sabha",
    phase: "Phase 3",
    reporting: 100,
    winner: "Meera Pawar",
    party: "NCP-SP",
    alliance: "INDIA",
    runnerUp: "Kavita Deshmukh",
    runnerUpParty: "NCP",
    votes: 655812,
    previousVotes: 686714,
    voteShare: 48.7,
    previousVoteShare: 52.6,
    margin: 48761,
    previousMargin: 155774,
    turnout: 62.4,
    previousTurnout: 61.7,
    notaShare: 0.5,
    boothsReporting: 2226,
    totalBooths: 2226,
  },
  {
    state: "Tamil Nadu",
    district: "Coimbatore",
    constituency: "Coimbatore",
    electionType: "Lok Sabha",
    phase: "Phase 1",
    reporting: 100,
    winner: "R. Karthikeyan",
    party: "DMK",
    alliance: "INDIA",
    runnerUp: "M. Gopinath",
    runnerUpParty: "BJP",
    votes: 568916,
    previousVotes: 571150,
    voteShare: 45.3,
    previousVoteShare: 45.7,
    margin: 98720,
    previousMargin: 179143,
    turnout: 65.9,
    previousTurnout: 63.8,
    notaShare: 1.1,
    boothsReporting: 2059,
    totalBooths: 2059,
  },
  {
    state: "Bihar",
    district: "Patna",
    constituency: "Patna Sahib",
    electionType: "Lok Sabha",
    phase: "Phase 7",
    reporting: 96,
    winner: "Prakash Singh",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Aman Sinha",
    runnerUpParty: "INC",
    votes: 499325,
    previousVotes: 607506,
    voteShare: 48.2,
    previousVoteShare: 61.9,
    margin: 71344,
    previousMargin: 284657,
    turnout: 51.7,
    previousTurnout: 45.8,
    notaShare: 1.4,
    boothsReporting: 1984,
    totalBooths: 2067,
  },
  {
    state: "Karnataka",
    district: "Bengaluru Urban",
    constituency: "Bengaluru South",
    electionType: "Lok Sabha",
    phase: "Phase 2",
    reporting: 100,
    winner: "Nikhil Rao",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Ananya Reddy",
    runnerUpParty: "INC",
    votes: 758230,
    previousVotes: 739229,
    voteShare: 53.6,
    previousVoteShare: 62.2,
    margin: 202133,
    previousMargin: 331192,
    turnout: 54.3,
    previousTurnout: 53.4,
    notaShare: 0.8,
    boothsReporting: 2148,
    totalBooths: 2148,
  },
  {
    state: "Delhi",
    district: "New Delhi",
    constituency: "New Delhi",
    electionType: "Lok Sabha",
    phase: "Phase 6",
    reporting: 100,
    winner: "Dev Malhotra",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Rhea Sharma",
    runnerUpParty: "AAP",
    votes: 453118,
    previousVotes: 504206,
    voteShare: 50.6,
    previousVoteShare: 54.8,
    margin: 36218,
    previousMargin: 256504,
    turnout: 56.1,
    previousTurnout: 56.9,
    notaShare: 0.6,
    boothsReporting: 1511,
    totalBooths: 1511,
  },
  {
    state: "Kerala",
    district: "Thiruvananthapuram",
    constituency: "Thiruvananthapuram",
    electionType: "Lok Sabha",
    phase: "Phase 2",
    reporting: 100,
    winner: "Shashi Menon",
    party: "INC",
    alliance: "INDIA",
    runnerUp: "Rajeev Pillai",
    runnerUpParty: "BJP",
    votes: 422291,
    previousVotes: 416131,
    voteShare: 37.9,
    previousVoteShare: 41.2,
    margin: 16142,
    previousMargin: 99989,
    turnout: 66.8,
    previousTurnout: 73.7,
    notaShare: 0.4,
    boothsReporting: 1633,
    totalBooths: 1633,
  },
  {
    state: "Gujarat",
    district: "Surat",
    constituency: "Surat",
    electionType: "Lok Sabha",
    phase: "Phase 3",
    reporting: 100,
    winner: "Hemant Shah",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Uncontested",
    runnerUpParty: "None",
    votes: 0,
    previousVotes: 795651,
    voteShare: 100,
    previousVoteShare: 74.5,
    margin: 0,
    previousMargin: 548230,
    turnout: 0,
    previousTurnout: 64.7,
    notaShare: 0,
    boothsReporting: 0,
    totalBooths: 1928,
  },
  {
    state: "Assam",
    district: "Dibrugarh",
    constituency: "Dibrugarh",
    electionType: "Lok Sabha",
    phase: "Phase 1",
    reporting: 93,
    winner: "Tapan Gogoi",
    party: "BJP",
    alliance: "NDA",
    runnerUp: "Lurinjyoti Baruah",
    runnerUpParty: "AJP",
    votes: 642880,
    previousVotes: 659583,
    voteShare: 50.8,
    previousVoteShare: 64.9,
    margin: 96824,
    previousMargin: 364566,
    turnout: 76.4,
    previousTurnout: 77.3,
    notaShare: 0.7,
    boothsReporting: 1856,
    totalBooths: 1995,
  },
];

const state = {
  rows: [...sampleResults],
  filters: {
    state: "All",
    electionType: "All",
    alliance: "All",
    risk: "All",
    search: "",
  },
};

const numberFields = new Set([
  "reporting",
  "votes",
  "previousVotes",
  "voteShare",
  "previousVoteShare",
  "margin",
  "previousMargin",
  "turnout",
  "previousTurnout",
  "notaShare",
  "boothsReporting",
  "totalBooths",
]);

const formatNumber = (value) => new Intl.NumberFormat("en-IN").format(Number(value) || 0);
const formatPct = (value) => `${(Number(value) || 0).toFixed(1)}%`;
const swing = (row) => row.voteShare - row.previousVoteShare;
const turnoutChange = (row) => row.turnout - row.previousTurnout;

function competitiveness(row) {
  if (row.runnerUp === "Uncontested") return 12;
  const marginPressure = Math.max(0, 100 - row.margin / 2500);
  const swingPressure = Math.min(35, Math.abs(swing(row)) * 3);
  const turnoutPressure = Math.min(25, Math.abs(turnoutChange(row)) * 3);
  const reportingPressure = row.reporting < 100 ? 12 : 0;
  return Math.round(Math.min(100, marginPressure * 0.55 + swingPressure + turnoutPressure + reportingPressure));
}

function risk(row) {
  const score = competitiveness(row);
  if (score >= 72) return "High";
  if (score >= 45) return "Watch";
  return "Low";
}

function insight(row) {
  if (row.runnerUp === "Uncontested") {
    return `${row.constituency} was uncontested in this sample, so turnout and vote-share comparisons should be read separately from normal contests.`;
  }

  const voteSwing = swing(row);
  const turnoutMove = turnoutChange(row);
  const marginMove = row.margin - row.previousMargin;
  const swingWord = voteSwing >= 0 ? "gained" : "lost";
  const turnoutWord = turnoutMove >= 0 ? "rose" : "fell";
  const marginWord = marginMove >= 0 ? "expanded" : "narrowed";

  return `${row.constituency} ${swingWord} ${Math.abs(voteSwing).toFixed(1)} vote-share points for ${row.party}. Turnout ${turnoutWord} ${Math.abs(turnoutMove).toFixed(1)} points and the margin ${marginWord} by ${formatNumber(Math.abs(marginMove))} votes.`;
}

function uniqueValues(rows, key) {
  return ["All", ...Array.from(new Set(rows.map((row) => row[key]))).sort()];
}

function fillSelect(id, values, selected) {
  const select = document.getElementById(id);
  select.innerHTML = values.map((value) => `<option value="${escapeHtml(value)}">${escapeHtml(value)}</option>`).join("");
  select.value = selected;
}

function applyFilters() {
  const term = state.filters.search.trim().toLowerCase();

  return state.rows.filter((row) => {
    const text = `${row.state} ${row.district} ${row.constituency} ${row.party} ${row.alliance} ${row.winner}`.toLowerCase();
    return (
      (state.filters.state === "All" || row.state === state.filters.state) &&
      (state.filters.electionType === "All" || row.electionType === state.filters.electionType) &&
      (state.filters.alliance === "All" || row.alliance === state.filters.alliance) &&
      (state.filters.risk === "All" || risk(row) === state.filters.risk) &&
      (!term || text.includes(term))
    );
  });
}

function renderFilters() {
  fillSelect("state-filter", uniqueValues(state.rows, "state"), state.filters.state);
  fillSelect("type-filter", uniqueValues(state.rows, "electionType"), state.filters.electionType);
  fillSelect("alliance-filter", uniqueValues(state.rows, "alliance"), state.filters.alliance);
  fillSelect("risk-filter", ["All", "High", "Watch", "Low"], state.filters.risk);
}

function renderMetrics(rows) {
  const totalSeats = rows.length;
  const highRisk = rows.filter((row) => risk(row) === "High").length;
  const averageTurnout = average(rows, "turnout");
  const averageSwing = rows.length ? rows.reduce((sum, row) => sum + Math.abs(swing(row)), 0) / rows.length : 0;

  document.getElementById("metrics").innerHTML = [
    metric("Visible seats", formatNumber(totalSeats), "Filtered constituencies in the current view"),
    metric("High-risk seats", formatNumber(highRisk), "Close, volatile, or incomplete contests"),
    metric("Avg turnout", formatPct(averageTurnout), "Current turnout across visible seats"),
    metric("Avg swing", `${averageSwing.toFixed(1)} pts`, "Mean absolute vote-share movement"),
  ].join("");
}

function metric(label, value, copy) {
  return `<article class="metric-card"><strong>${value}</strong><span>${label}<br>${copy}</span></article>`;
}

function renderMap(rows) {
  const board = document.getElementById("map-board");
  document.getElementById("visible-count").textContent = `${rows.length} seats`;

  if (!rows.length) {
    board.innerHTML = emptyState();
    return;
  }

  board.innerHTML = rows
    .map((row) => {
      const score = competitiveness(row);
      return `
        <article class="seat-tile" data-alliance="${escapeHtml(row.alliance)}">
          <strong>${escapeHtml(row.constituency)}</strong>
          <span>${escapeHtml(row.state)} · ${escapeHtml(row.party)}</span>
          <div class="seat-score">
            <div class="score-track"><div class="score-fill" style="width:${score}%"></div></div>
            <span>${score}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderInsights(rows) {
  const list = document.getElementById("insight-list");
  const ranked = [...rows].sort((a, b) => competitiveness(b) - competitiveness(a)).slice(0, 5);

  if (!ranked.length) {
    list.innerHTML = emptyState();
    return;
  }

  list.innerHTML = ranked
    .map(
      (row) => `
        <article class="insight-card">
          <h3>${escapeHtml(row.constituency)}</h3>
          <p>${escapeHtml(insight(row))}</p>
        </article>
      `,
    )
    .join("");
}

function renderWatchList(rows) {
  const list = document.getElementById("watch-list");
  const watchRows = [...rows]
    .filter((row) => risk(row) !== "Low" || row.reporting < 100)
    .sort((a, b) => competitiveness(b) - competitiveness(a))
    .slice(0, 6);

  if (!watchRows.length) {
    list.innerHTML = '<div class="empty-state"><strong>No urgent seats.</strong><span>Current filters show low monitoring risk.</span></div>';
    return;
  }

  list.innerHTML = watchRows
    .map(
      (row) => `
        <article class="watch-card">
          <header>
            <strong>${escapeHtml(row.constituency)}</strong>
            ${riskBadge(row)}
          </header>
          <p>${escapeHtml(row.phase)} · ${formatPct(row.reporting)} reporting · margin ${formatNumber(row.margin)}</p>
        </article>
      `,
    )
    .join("");
}

function renderSwingChart(rows) {
  const chart = document.getElementById("swing-chart");
  const ranked = [...rows].sort((a, b) => Math.abs(swing(b)) - Math.abs(swing(a))).slice(0, 8);

  if (!ranked.length) {
    chart.innerHTML = emptyState();
    return;
  }

  chart.innerHTML = ranked
    .map((row) => {
      const value = swing(row);
      const width = Math.min(50, Math.abs(value) * 3.1);
      const cls = value >= 0 ? "positive" : "negative";
      return `
        <div class="bar-row">
          <span class="bar-label">${escapeHtml(row.constituency)}</span>
          <div class="bar-track"><div class="bar-fill ${cls}" style="width:${width}%"></div></div>
          <span class="bar-value ${value >= 0 ? "positive-text" : "negative-text"}">${value >= 0 ? "+" : ""}${value.toFixed(1)}</span>
        </div>
      `;
    })
    .join("");
}

function renderTable(rows) {
  const table = document.getElementById("results-table");

  if (!rows.length) {
    table.innerHTML = `<tr><td colspan="8">${emptyState()}</td></tr>`;
    return;
  }

  table.innerHTML = rows
    .map((row) => {
      const voteSwing = swing(row);
      return `
        <tr>
          <td><div class="table-main"><strong>${escapeHtml(row.constituency)}</strong><span>${escapeHtml(row.district)}, ${escapeHtml(row.state)}</span></div></td>
          <td><div class="table-main"><strong>${escapeHtml(row.winner)}</strong><span>${escapeHtml(row.party)} vs ${escapeHtml(row.runnerUpParty)}</span></div></td>
          <td><span class="tag">${escapeHtml(row.alliance)}</span></td>
          <td>${formatPct(row.voteShare)}</td>
          <td class="${voteSwing >= 0 ? "positive-text" : "negative-text"}">${voteSwing >= 0 ? "+" : ""}${voteSwing.toFixed(1)} pts</td>
          <td>${formatPct(row.turnout)} <span class="${turnoutChange(row) >= 0 ? "positive-text" : "negative-text"}">(${turnoutChange(row) >= 0 ? "+" : ""}${turnoutChange(row).toFixed(1)})</span></td>
          <td>${formatNumber(row.margin)}</td>
          <td>${riskBadge(row)}</td>
        </tr>
      `;
    })
    .join("");
}

function riskBadge(row) {
  const level = risk(row);
  return `<span class="risk-badge risk-${level.toLowerCase()}">${level}</span>`;
}

function average(rows, key) {
  if (!rows.length) return 0;
  return rows.reduce((sum, row) => sum + Number(row[key] || 0), 0) / rows.length;
}

function emptyState() {
  return document.getElementById("empty-template").innerHTML;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function render() {
  const rows = applyFilters();
  renderMetrics(rows);
  renderMap(rows);
  renderInsights(rows);
  renderWatchList(rows);
  renderSwingChart(rows);
  renderTable(rows);
}

function parseCsv(text) {
  const lines = text.trim().split(/\r?\n/).filter(Boolean);
  if (lines.length < 2) return [];

  const headers = splitCsvLine(lines[0]).map((header) => header.trim());
  return lines.slice(1).map((line) => {
    const values = splitCsvLine(line);
    return headers.reduce((row, header, index) => {
      const rawValue = values[index]?.trim() ?? "";
      row[header] = numberFields.has(header) ? Number(rawValue) : rawValue;
      return row;
    }, {});
  });
}

function splitCsvLine(line) {
  const values = [];
  let current = "";
  let quoted = false;

  for (const character of line) {
    if (character === '"') {
      quoted = !quoted;
    } else if (character === "," && !quoted) {
      values.push(current);
      current = "";
    } else {
      current += character;
    }
  }

  values.push(current);
  return values;
}

function bindEvents() {
  const filterMap = {
    "state-filter": "state",
    "type-filter": "electionType",
    "alliance-filter": "alliance",
    "risk-filter": "risk",
  };

  Object.entries(filterMap).forEach(([id, key]) => {
    document.getElementById(id).addEventListener("change", (event) => {
      state.filters[key] = event.target.value;
      render();
    });
  });

  document.getElementById("search-filter").addEventListener("input", (event) => {
    state.filters.search = event.target.value;
    render();
  });

  document.getElementById("reset-data").addEventListener("click", () => {
    state.rows = [...sampleResults];
    state.filters = { state: "All", electionType: "All", alliance: "All", risk: "All", search: "" };
    document.getElementById("search-filter").value = "";
    document.getElementById("data-status-title").textContent = "Sample data loaded";
    document.getElementById("data-status-copy").textContent = "Use Upload to test your own CSV without touching the source files.";
    renderFilters();
    render();
  });

  document.getElementById("csv-upload").addEventListener("change", async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    const rows = parseCsv(text);
    if (!rows.length) return;

    state.rows = rows;
    state.filters = { state: "All", electionType: "All", alliance: "All", risk: "All", search: "" };
    document.getElementById("search-filter").value = "";
    document.getElementById("data-status-title").textContent = file.name;
    document.getElementById("data-status-copy").textContent = `${rows.length} rows imported locally. No data was uploaded to a server.`;
    renderFilters();
    render();
  });
}

renderFilters();
bindEvents();
render();
