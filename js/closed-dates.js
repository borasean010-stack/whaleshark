// 고래상어 예약 마감 날짜 (YYYY-MM-DD). 여기에 넣은 날은 모든 예약폼과 에이전시 포털에서 예약을 받지 않는다.
// 다시 열려면 그 날짜만 지우면 된다.
export const CLOSED_DATES = ["2026-12-26", "2026-12-28", "2026-12-29"];
// 상품만 마감: 그날 그 상품만 받지 않고 나머지 상품은 그대로 받는다 (VF=VIP 패스트트랙, F=패스트트랙, R=레귤러, T=티켓만)
export const CLOSED_TOURS = { "2026-12-29": ["VF"], "2026-12-30": ["VF", "F"] };
// 그날만 미팅 시간이 다른 상품: 원래 시간(패스트트랙 07:30)은 마감하고 여기 적은 시간으로만 받는다. 예약폼·에이전시 포털·바우처에 같이 적용
export const SLOT_TIMES = { "2026-12-29": { F: "08:30" } };
export const slotTime = (d, tour) => (SLOT_TIMES[String(d || "").trim()] || {})[tour] || "";
export const isClosedDay = (d) => CLOSED_DATES.includes(String(d || "").trim());
export const isClosedDate = (d, tour) => isClosedDay(d) || (CLOSED_TOURS[String(d || "").trim()] || []).includes(tour);
// 그 상품을 골랐을 때 달력에서 막을 날짜 전부
export const closedDatesFor = (tour) => [...CLOSED_DATES, ...Object.keys(CLOSED_TOURS).filter(d => CLOSED_TOURS[d].includes(tour))];
