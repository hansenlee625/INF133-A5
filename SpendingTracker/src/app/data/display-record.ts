import Decimal from 'decimal.js';

export type DataFilter = "all" | "spending" | "earning";
export type SortOrder = "latest" | "earliest";
export type YearFilter = number | "all";
export type MonthFilter = number | "all";

export interface DisplayRecord{
  category: "spending" | "earning";
  id: string;
  date: Date;
  amount: Decimal;
  note?: string;

  //For Spending
  location?: string;
  beneficiary?: string;

  //For Earning
  source?: string;
}
