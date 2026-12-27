// 고래상어 예약 마감 날짜 (YYYY-MM-DD). 여기에 넣은 날은 모든 예약폼과 에이전시 포털에서 예약을 받지 않는다.
// 다시 열려면 그 날짜만 지우면 된다.
export const CLOSED_DATES = ["2026-12-26", "2026-12-28"];
export const isClosedDate = (d) => CLOSED_DATES.includes(String(d || "").trim());
