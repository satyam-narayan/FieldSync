import Calendar from './calendar.svg';
import DownArrow from './downArrow.svg';
import FieldSync from './fieldSync.svg';
import Setting from './setting.svg';
import Storefront from './storefront.svg';
import UpArrow from './upArrow.svg';
import VisitArrow from './visitArrow.svg';
import VisitBag from './visitBag.svg';
import VisitClosed from './visitClosed.svg';
import VisitFilter from './visitFilter.svg';
import VisitFollowUp from './visitFollowUp.svg';
import VisitMonth from './visitMonth.svg';
import VisitNoOrder from './visitNoOrder.svg';
import VisitPending from './visitPending.svg';
import VisitShop from './visitShop.svg';
import VisitSynced from './visitSynced.svg';
import VisitWeek from './visitWeek.svg';
import Wifi from './wifi.svg';
import WifiOff from './wifiOff.svg';

export const Icons = {
  calendar: Calendar,
  downArrow: DownArrow,
  fieldSync: FieldSync,
  setting: Setting,
  storefront: Storefront,
  upArrow: UpArrow,
  visitArrow: VisitArrow,
  visitBag: VisitBag,
  visitClosed: VisitClosed,
  visitFilter: VisitFilter,
  visitFollowUp: VisitFollowUp,
  visitMonth: VisitMonth,
  visitNoOrder: VisitNoOrder,
  visitPending: VisitPending,
  visitShop: VisitShop,
  visitSynced: VisitSynced,
  visitWeek: VisitWeek,
  wifi: Wifi,
  wifiOff: WifiOff,
} as const;

export type IconName = keyof typeof Icons;
