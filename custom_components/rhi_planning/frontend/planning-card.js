/* RHI UX Core 1.6.7 */
// RHI UX Core 1.6.7 — build-time presentation primitives only.
// No domain semantics or Home Assistant contract/entity knowledge belongs here.
const RHI_UX_CORE_VERSION = "1.6.7";
const RHI_UX_COMPANY_LOGO_SVG = "<svg viewBox=\"75 116 1624 688\" role=\"img\" aria-labelledby=\"title desc\">\n<title id=\"title\">Robotix.be</title>\n<desc id=\"desc\">DomotiX · Network · Security</desc>\n<path fill=\"#0B4C86\" fill-rule=\"evenodd\" d=\"M536,549 L516,554 L512,556 L501,558 L497,560 L497,609 L512,608 L513,607 L525,606 L537,603 L537,551ZM1698,698 L1696,696 L1692,695 L1678,695 L1677,694 L1658,694 L1657,693 L1638,693 L1637,692 L1618,692 L1617,691 L1573,690 L1572,689 L1552,689 L1551,688 L1524,688 L1523,687 L1494,687 L1493,686 L1447,685 L1446,684 L1441,684 L1440,683 L1441,682 L1440,679 L1440,636 L1419,633 L1418,632 L1397,630 L1396,629 L1381,628 L1380,627 L1364,625 L1362,623 L1362,542 L1360,539 L1334,531 L1327,530 L1313,525 L1310,525 L1293,519 L1262,511 L1255,508 L1245,506 L1211,495 L1201,493 L1175,484 L1172,484 L1148,476 L1145,476 L1122,468 L1115,467 L1092,459 L1085,458 L1076,454 L1059,450 L1049,446 L1036,443 L1033,441 L1030,441 L1013,435 L1006,434 L997,430 L987,428 L964,420 L957,419 L944,414 L941,414 L928,409 L925,409 L909,403 L906,403 L890,397 L887,397 L867,404 L857,406 L848,410 L832,414 L819,419 L809,421 L784,430 L781,430 L771,434 L761,436 L752,440 L749,440 L721,450 L714,451 L683,462 L680,462 L639,476 L623,480 L620,482 L614,483 L601,488 L598,488 L595,490 L583,493 L573,497 L563,496 L562,495 L554,495 L547,499 L538,508 L343,571 L342,572 L342,638 L338,640 L332,640 L321,643 L315,643 L314,644 L309,644 L301,646 L300,648 L300,683 L296,685 L252,686 L251,687 L231,687 L230,688 L210,688 L209,689 L191,689 L190,690 L170,690 L169,691 L152,691 L151,692 L135,692 L134,693 L82,695 L81,696 L77,696 L76,700 L78,701 L121,701 L122,702 L299,704 L300,705 L300,729 L302,732 L306,733 L315,733 L316,734 L334,735 L335,736 L360,738 L361,739 L371,739 L372,740 L380,740 L381,741 L400,742 L401,743 L408,743 L409,744 L417,744 L418,745 L427,745 L428,746 L436,746 L437,747 L453,748 L454,749 L472,750 L473,751 L489,752 L490,753 L514,755 L515,756 L522,756 L523,757 L558,760 L559,761 L591,764 L599,766 L607,766 L608,767 L625,768 L632,770 L657,772 L665,774 L691,776 L692,777 L698,777 L706,779 L713,779 L714,780 L721,780 L729,782 L752,784 L753,785 L765,786 L766,787 L781,788 L789,790 L812,792 L813,793 L819,793 L820,794 L826,794 L827,795 L833,795 L841,797 L848,797 L849,798 L855,798 L856,799 L862,799 L870,801 L884,802 L885,801 L906,799 L907,798 L913,798 L914,797 L920,797 L921,796 L927,796 L928,795 L934,795 L935,794 L941,794 L942,793 L948,793 L949,792 L955,792 L956,791 L962,791 L970,789 L985,788 L986,787 L992,787 L999,785 L1006,785 L1007,784 L1035,781 L1036,780 L1042,780 L1050,778 L1057,778 L1058,777 L1065,777 L1066,776 L1072,776 L1080,774 L1103,772 L1104,771 L1112,771 L1113,770 L1127,769 L1128,768 L1149,766 L1150,765 L1157,765 L1165,763 L1173,763 L1174,762 L1190,761 L1191,760 L1205,759 L1213,757 L1223,757 L1224,756 L1256,753 L1257,752 L1264,752 L1265,751 L1272,751 L1273,750 L1316,746 L1324,744 L1332,744 L1333,743 L1341,743 L1342,742 L1350,742 L1351,741 L1359,741 L1360,740 L1369,740 L1370,739 L1378,739 L1379,738 L1387,738 L1388,737 L1398,737 L1399,736 L1416,735 L1417,734 L1424,734 L1425,733 L1434,733 L1440,731 L1440,708 L1441,707 L1440,706 L1442,704 L1513,704 L1514,703 L1524,703 L1527,704 L1528,703 L1657,702 L1658,701 L1695,701ZM1408,720 L1404,722 L1400,721 L1400,652 L1399,651 L1384,649 L1383,648 L1377,648 L1376,647 L1369,647 L1368,646 L1349,644 L1349,726 L1348,727 L1341,727 L1340,728 L1333,728 L1332,729 L1314,730 L1313,729 L1313,640 L1307,638 L1278,635 L1277,634 L1271,634 L1263,632 L1224,628 L1224,738 L1222,740 L1189,743 L1188,744 L1180,744 L1179,745 L1171,745 L1170,746 L1163,746 L1162,747 L1139,749 L1138,750 L1131,750 L1130,751 L1122,751 L1121,752 L1114,752 L1113,753 L1096,754 L1095,753 L1095,611 L1071,608 L1070,607 L1048,605 L1047,604 L1040,604 L1039,603 L1033,603 L1032,602 L1026,602 L1025,601 L1019,601 L1011,599 L1003,599 L995,597 L972,595 L971,594 L959,593 L958,592 L954,592 L953,593 L953,772 L951,774 L937,775 L936,776 L908,779 L900,781 L893,781 L885,783 L877,783 L876,782 L862,781 L861,780 L855,780 L847,778 L840,778 L839,777 L817,775 L816,774 L807,774 L806,773 L800,773 L799,772 L793,772 L785,770 L778,770 L777,769 L770,769 L769,768 L762,768 L761,767 L739,765 L738,764 L730,764 L729,763 L729,606 L714,607 L706,609 L676,612 L675,613 L661,614 L660,615 L646,616 L645,617 L631,618 L630,619 L623,619 L622,620 L622,750 L621,751 L588,748 L587,747 L571,746 L570,745 L562,745 L561,744 L552,744 L551,743 L544,743 L537,741 L537,631 L536,630 L507,633 L506,634 L500,634 L499,635 L485,636 L484,637 L476,638 L476,735 L475,736 L466,736 L465,735 L465,644 L464,643 L464,639 L402,648 L402,729 L401,730 L364,727 L361,725 L361,661 L364,659 L370,659 L371,658 L377,658 L378,657 L394,655 L395,654 L395,650 L394,649 L362,653 L361,654 L355,654 L354,655 L340,656 L339,657 L327,658 L326,659 L318,659 L317,660 L313,660 L312,659 L312,655 L322,652 L342,650 L355,647 L393,643 L406,640 L413,640 L414,639 L420,639 L421,638 L434,637 L435,636 L441,636 L449,634 L456,634 L457,633 L463,633 L471,631 L479,631 L480,630 L492,629 L493,628 L509,627 L510,626 L530,624 L536,622 L552,621 L553,620 L576,618 L583,616 L607,614 L608,613 L615,613 L616,612 L624,612 L632,610 L640,610 L648,608 L671,606 L672,605 L701,602 L702,601 L709,601 L710,600 L716,600 L717,599 L723,599 L731,597 L739,597 L747,595 L755,595 L762,593 L770,593 L771,592 L792,590 L800,588 L832,585 L833,584 L861,581 L862,580 L879,579 L880,578 L887,578 L888,577 L898,577 L906,579 L915,579 L916,580 L923,580 L924,581 L956,584 L963,586 L979,587 L986,589 L1002,590 L1003,591 L1031,594 L1039,596 L1046,596 L1054,598 L1062,598 L1063,599 L1069,599 L1076,601 L1083,601 L1084,602 L1090,602 L1098,604 L1106,604 L1107,605 L1113,605 L1114,606 L1120,606 L1121,607 L1127,607 L1135,609 L1143,609 L1144,610 L1166,612 L1167,613 L1181,614 L1189,616 L1197,616 L1198,617 L1210,618 L1211,619 L1218,619 L1219,620 L1233,621 L1234,622 L1242,622 L1243,623 L1272,626 L1273,627 L1279,627 L1287,629 L1312,631 L1313,632 L1319,632 L1320,633 L1339,635 L1340,636 L1347,636 L1354,638 L1362,638 L1363,639 L1369,639 L1376,641 L1404,644 L1408,646ZM885,440 L886,441 L886,560 L883,562 L875,562 L869,564 L861,564 L853,566 L846,566 L845,567 L817,570 L816,569 L816,460 L819,458 L822,458 L826,456 L829,456 L833,454 L836,454 L840,452 L843,452 L847,450 L858,448 L875,442ZM1339,551 L1339,612 L1338,613 L1338,620 L1337,621 L1332,620 L1330,617 L1330,589 L1331,588 L1331,578 L1330,577 L1331,559 L1330,558 L1330,554 L1316,549 L1283,541 L1276,538 L1269,537 L1251,531 L1248,531 L1248,606 L1246,608 L1238,608 L1237,607 L1230,607 L1222,605 L1215,605 L1214,604 L1208,604 L1207,603 L1201,603 L1200,602 L1194,602 L1193,601 L1187,601 L1186,600 L1180,600 L1172,598 L1149,596 L1142,594 L1135,594 L1128,592 L1086,587 L1085,586 L1066,584 L1065,583 L1058,583 L1057,582 L1035,580 L1034,579 L1021,578 L1020,577 L1014,577 L1013,576 L1007,576 L999,574 L992,574 L991,573 L985,573 L977,571 L963,570 L959,568 L959,524 L958,523 L958,509 L959,508 L959,455 L958,454 L958,448 L955,448 L941,443 L920,438 L891,429 L885,429 L860,437 L843,441 L823,448 L820,448 L813,451 L799,454 L786,459 L779,460 L766,465 L749,469 L743,472 L743,579 L741,581 L709,585 L708,586 L702,586 L701,587 L695,587 L694,588 L688,588 L687,589 L666,591 L665,592 L657,592 L656,593 L650,593 L649,594 L643,594 L635,596 L620,597 L612,599 L604,599 L603,598 L603,583 L602,582 L602,578 L603,577 L603,546 L602,545 L603,543 L603,523 L602,522 L602,513 L600,513 L556,527 L553,527 L543,531 L526,535 L488,548 L485,548 L482,550 L482,564 L480,566 L444,575 L440,577 L429,579 L425,581 L421,581 L414,584 L411,584 L395,589 L395,625 L396,626 L404,624 L416,623 L417,622 L423,622 L424,621 L451,618 L458,616 L464,616 L470,614 L478,614 L479,613 L489,612 L490,611 L490,556 L493,554 L522,547 L543,540 L545,547 L545,599 L544,600 L545,607 L543,609 L525,611 L518,613 L504,614 L503,615 L497,615 L496,616 L477,618 L476,619 L464,620 L463,621 L456,621 L455,622 L429,625 L428,626 L422,626 L421,627 L389,631 L388,632 L376,633 L375,634 L369,634 L362,636 L358,635 L358,583 L360,581 L372,578 L391,571 L394,571 L429,559 L432,559 L435,557 L444,555 L466,547 L469,547 L491,539 L494,539 L506,534 L509,534 L542,523 L545,523 L551,520 L564,517 L577,512 L580,512 L587,509 L590,509 L597,506 L610,503 L616,500 L636,495 L665,485 L679,482 L689,478 L692,478 L728,466 L735,465 L778,451 L785,450 L798,445 L818,440 L828,436 L848,431 L861,426 L870,424 L873,422 L884,420 L887,418 L913,426 L916,426 L926,430 L933,431 L936,433 L957,438 L999,451 L1006,452 L1023,458 L1030,459 L1033,461 L1065,469 L1085,476 L1092,477 L1099,480 L1120,485 L1130,489 L1141,491 L1147,494 L1182,503 L1212,513 L1231,517 L1265,528 L1268,528 L1272,530 L1303,538 L1309,541 L1316,542 L1326,546 L1336,548ZM1248,241 L1248,281 L1249,282 L1295,282 L1296,281 L1296,241 L1295,240 L1249,240ZM1493,178 L1490,184 L1487,195 L1487,246 L1488,247 L1489,255 L1493,263 L1498,270 L1503,274 L1515,280 L1523,282 L1533,282 L1534,283 L1640,282 L1641,280 L1641,250 L1640,246 L1549,246 L1546,245 L1541,240 L1540,237 L1541,234 L1639,234 L1641,226 L1641,198 L1640,197 L1640,191 L1635,178 L1625,167 L1618,163 L1602,159 L1526,159 L1525,160 L1517,161 L1505,166ZM1540,201 L1548,193 L1581,193 L1584,194 L1589,199 L1590,206 L1589,207 L1582,207 L1581,208 L1545,208 L1540,206ZM998,159 L995,161 L995,281 L996,282 L1049,282 L1049,160 L1048,159ZM1059,159 L1059,162 L1114,221 L1105,232 L1062,276 L1059,280 L1059,282 L1126,282 L1150,257 L1160,266 L1174,282 L1241,282 L1241,280 L1190,226 L1187,221 L1243,163 L1244,161 L1243,159 L1178,159 L1151,187 L1125,159 L1119,159 L1118,158 L1117,159ZM865,177 L852,165 L842,161 L834,160 L833,159 L819,159 L818,158 L815,159 L749,159 L748,160 L740,161 L728,166 L715,179 L712,185 L709,196 L709,245 L713,258 L718,266 L725,273 L737,279 L749,282 L831,282 L832,281 L841,280 L853,275 L866,262 L870,254 L872,246 L873,203 L872,202 L871,190ZM765,202 L770,198 L775,196 L805,196 L806,197 L810,197 L816,202 L819,211 L819,231 L816,239 L813,242 L804,245 L777,245 L768,242 L763,236 L763,230 L762,229 L762,211ZM514,177 L508,170 L499,164 L482,159 L456,159 L455,158 L446,158 L445,159 L392,159 L375,164 L365,171 L359,178 L353,193 L353,199 L352,200 L352,240 L353,241 L354,252 L358,261 L372,275 L385,280 L395,281 L396,282 L476,282 L477,281 L483,281 L491,279 L505,272 L513,264 L517,257 L520,248 L520,242 L521,241 L521,197 L520,196 L519,188ZM408,204 L414,198 L420,196 L450,196 L457,198 L463,204 L465,209 L465,232 L463,237 L457,243 L449,245 L422,245 L414,243 L409,239 L406,231 L406,210ZM894,134 L894,158 L893,159 L877,159 L876,160 L876,196 L893,196 L894,197 L894,247 L895,248 L896,257 L901,268 L911,277 L924,282 L929,282 L930,283 L965,283 L966,282 L980,281 L982,279 L982,245 L981,244 L959,245 L954,243 L951,240 L949,234 L949,197 L950,196 L979,196 L979,160 L978,159 L950,159 L949,158 L949,122 L948,121 L924,127 L920,127 L912,130 L899,132ZM134,122 L134,281 L135,282 L191,282 L192,281 L192,230 L193,229 L223,229 L272,282 L345,282 L343,277 L338,273 L295,227 L312,223 L323,217 L333,206 L336,199 L338,191 L338,155 L336,147 L332,139 L324,130 L315,125 L306,122 L289,121 L288,120 L137,120ZM192,163 L193,162 L266,162 L271,164 L275,168 L277,173 L277,178 L275,183 L271,187 L266,189 L193,189 L192,188ZM1311,117 L1310,118 L1310,260 L1311,261 L1310,263 L1310,280 L1311,282 L1358,282 L1362,272 L1372,279 L1383,282 L1435,282 L1448,279 L1458,274 L1467,265 L1471,258 L1474,247 L1474,240 L1475,239 L1474,193 L1471,183 L1465,173 L1458,167 L1451,163 L1435,159 L1390,159 L1375,163 L1366,169 L1365,168 L1365,118 L1364,117ZM1366,200 L1373,196 L1407,196 L1413,198 L1418,203 L1420,209 L1420,232 L1419,233 L1419,237 L1415,242 L1407,245 L1373,245 L1368,243 L1365,239 L1365,202ZM995,118 L995,151 L1049,151 L1049,117 L996,117ZM533,118 L533,281 L534,282 L582,282 L583,276 L585,272 L591,277 L597,280 L605,281 L606,282 L658,282 L674,278 L684,272 L690,266 L697,251 L698,239 L699,238 L699,229 L698,228 L698,193 L697,192 L697,188 L692,177 L684,168 L673,162 L661,159 L613,159 L600,162 L589,169 L588,168 L588,118 L587,117 L534,117ZM593,197 L596,196 L630,196 L638,199 L643,206 L643,234 L641,239 L638,242 L629,245 L598,245 L591,243 L588,239 L588,203Z\"/>\n<path fill=\"#5B95C8\" fill-rule=\"evenodd\" d=\"M1143,328 L1137,334 L1136,337 L1137,342 L1140,346 L1144,348 L1150,348 L1156,343 L1157,340 L1156,333 L1150,328ZM594,328 L588,334 L588,341 L593,347 L601,348 L607,344 L609,338 L608,334 L602,328ZM1591,313 L1590,314 L1609,341 L1609,360 L1617,360 L1618,359 L1618,341 L1635,317 L1636,313 L1635,312 L1628,312 L1614,331 L1612,330 L1605,319 L1599,312 L1598,313ZM1539,312 L1537,314 L1538,321 L1551,321 L1552,322 L1552,358 L1553,360 L1561,360 L1562,359 L1562,322 L1563,321 L1576,321 L1577,320 L1577,313 L1576,312ZM1519,312 L1512,313 L1512,360 L1520,360 L1521,358 L1521,314ZM1453,312 L1452,313 L1452,360 L1460,360 L1461,359 L1461,343 L1462,342 L1469,342 L1483,360 L1492,360 L1493,359 L1481,343 L1482,341 L1487,339 L1490,336 L1492,331 L1492,324 L1489,318 L1484,314 L1477,312ZM1461,322 L1462,321 L1478,321 L1482,324 L1483,329 L1478,334 L1462,334 L1461,333ZM1391,313 L1391,347 L1394,354 L1398,358 L1405,361 L1418,361 L1424,359 L1428,356 L1432,348 L1432,313 L1431,312 L1425,312 L1423,314 L1423,346 L1419,351 L1414,353 L1408,353 L1402,349 L1400,344 L1400,313 L1399,312ZM1273,313 L1273,359 L1274,360 L1308,360 L1308,352 L1283,352 L1282,351 L1282,341 L1283,340 L1305,340 L1306,339 L1306,332 L1283,332 L1282,331 L1282,322 L1283,321 L1306,321 L1308,319 L1308,314 L1306,312 L1275,312ZM1040,313 L1040,359 L1041,360 L1048,360 L1049,359 L1049,345 L1054,341 L1071,360 L1082,360 L1081,357 L1061,335 L1081,313 L1079,312 L1071,312 L1051,331 L1049,330 L1049,313 L1048,312ZM982,312 L981,313 L981,325 L980,326 L980,345 L981,346 L981,356 L980,358 L981,360 L989,360 L990,343 L991,342 L992,343 L993,342 L998,343 L1012,360 L1021,360 L1020,356 L1010,343 L1011,341 L1017,338 L1020,333 L1021,326 L1019,320 L1013,314 L1006,312ZM989,325 L991,321 L1007,321 L1011,324 L1012,328 L1006,334 L991,334 L990,333ZM832,313 L834,322 L838,332 L838,335 L847,360 L854,360 L856,358 L865,330 L867,332 L876,359 L877,360 L884,360 L885,359 L899,315 L898,312 L891,312 L890,313 L885,327 L883,337 L880,343 L870,313 L863,312 L861,314 L854,337 L851,342 L848,336 L841,313 L839,312ZM781,312 L780,313 L780,320 L781,321 L794,321 L795,322 L795,358 L796,360 L804,360 L804,329 L805,328 L805,322 L806,321 L818,321 L820,319 L820,314 L818,312ZM731,312 L729,314 L729,355 L730,356 L730,360 L765,360 L765,353 L764,352 L740,352 L739,351 L739,341 L740,340 L762,340 L763,339 L763,333 L762,332 L740,332 L739,331 L739,322 L740,321 L763,321 L765,319 L764,313 L763,312ZM664,313 L664,359 L665,360 L672,360 L673,359 L673,330 L674,329 L698,360 L707,360 L707,313 L706,312 L698,313 L698,342 L697,343 L673,312 L666,312ZM493,312 L492,314 L508,336 L491,359 L492,360 L501,360 L510,348 L515,344 L527,360 L536,360 L537,358 L521,337 L521,334 L536,315 L536,313 L535,312 L527,312 L514,328 L501,312ZM466,312 L465,313 L465,359 L466,360 L474,360 L474,312ZM410,312 L409,313 L409,319 L413,321 L423,321 L424,322 L424,359 L425,360 L432,360 L433,359 L433,322 L435,320 L436,321 L448,320 L449,319 L449,314 L448,312ZM274,313 L274,323 L273,324 L273,358 L275,360 L282,360 L283,359 L283,336 L284,335 L288,341 L296,358 L302,358 L307,350 L311,340 L313,338 L313,336 L315,334 L316,335 L316,359 L317,360 L324,360 L325,359 L325,313 L324,312 L315,312 L303,338 L299,343 L283,312 L275,312ZM139,312 L138,313 L138,359 L139,360 L161,360 L162,359 L166,359 L172,356 L179,349 L182,343 L182,330 L179,322 L172,315 L164,312ZM148,320 L163,321 L170,326 L173,333 L173,338 L171,344 L165,350 L162,351 L148,351 L147,350 L147,321ZM1344,312 L1339,314 L1330,322 L1326,332 L1327,345 L1330,351 L1338,358 L1346,361 L1357,361 L1368,356 L1371,353 L1371,351 L1366,346 L1361,350 L1354,353 L1349,353 L1343,351 L1338,346 L1336,342 L1336,331 L1338,327 L1343,322 L1348,320 L1358,321 L1365,326 L1368,325 L1371,320 L1366,315 L1359,312 L1354,312 L1353,311ZM1237,311 L1224,313 L1220,315 L1215,322 L1215,330 L1221,337 L1230,340 L1239,341 L1244,345 L1244,348 L1240,352 L1237,353 L1230,353 L1223,350 L1220,347 L1218,347 L1214,352 L1214,354 L1227,361 L1243,360 L1247,358 L1251,354 L1253,350 L1253,341 L1247,335 L1243,333 L1227,330 L1224,327 L1224,324 L1229,320 L1237,320 L1244,323 L1246,325 L1249,323 L1251,318 L1249,316ZM929,312 L922,315 L913,325 L911,331 L911,342 L915,351 L920,356 L927,360 L931,361 L946,360 L952,357 L959,350 L962,344 L962,329 L961,326 L954,317 L947,313 L939,311ZM930,321 L933,320 L944,321 L950,326 L953,333 L952,343 L943,352 L939,353 L930,352 L923,346 L920,339 L921,330 L924,325ZM355,315 L350,320 L345,330 L346,345 L352,354 L360,359 L367,361 L379,360 L387,356 L393,350 L397,340 L397,332 L394,323 L385,314 L377,311 L364,311ZM361,322 L365,320 L376,320 L381,322 L385,326 L387,330 L387,341 L385,345 L380,350 L375,352 L366,352 L358,347 L355,342 L354,333 L357,326ZM215,313 L205,322 L202,329 L201,338 L204,348 L211,356 L219,360 L230,361 L242,357 L249,351 L253,342 L253,336 L254,335 L253,334 L253,328 L250,322 L243,315 L234,311 L221,311ZM218,322 L222,320 L233,320 L237,322 L242,327 L244,332 L244,339 L241,346 L237,350 L232,352 L223,352 L217,349 L213,345 L211,340 L211,332 L213,327Z\"/>\n</svg>";

function rhiUxEscape(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[ch]));
}

function rhiUxDisplay(value, fallback = "—") {
  return value === undefined || value === null || value === "" ? fallback : String(value);
}

function rhiUxLocaleCandidates(locale = "en") {
  const normalized = String(locale || "en").trim().replace(/_/g, "-").toLowerCase();
  const base = normalized.split("-")[0] || "en";
  return [...new Set([normalized, base, "en"])];
}

function rhiUxTranslate(resources = {}, key = "", { locale = "en", params = {}, fallback = "" } = {}) {
  const wanted = String(key || "");
  let template = "";
  for (const candidate of rhiUxLocaleCandidates(locale)) {
    const row = resources?.[candidate];
    if (row && Object.prototype.hasOwnProperty.call(row, wanted)) {
      template = String(row[wanted] ?? "");
      break;
    }
  }
  if (!template) template = fallback || wanted;
  return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (_, name) => rhiUxEscape(rhiUxDisplay(params?.[name], "")));
}

function rhiUxFormatNumber(value, { locale = "en", maximumFractionDigits = 2, minimumFractionDigits = 0 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { maximumFractionDigits, minimumFractionDigits }).format(Number(value));
}

function rhiUxFormatCurrency(value, currency = "EUR", { locale = "en", maximumFractionDigits = 2 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"currency", currency, maximumFractionDigits }).format(Number(value));
}

function rhiUxFormatPercent(value, { locale = "en", scale = 100, maximumFractionDigits = 1 } = {}) {
  if (value === undefined || value === null || value === "" || !Number.isFinite(Number(value))) return "—";
  return new Intl.NumberFormat(locale, { style:"percent", maximumFractionDigits }).format(Number(value) / Number(scale || 100));
}

function rhiUxFormatDateTime(value, { locale = "en", dateStyle = "medium", timeStyle = "short" } = {}) {
  if (value === undefined || value === null || value === "") return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale, { dateStyle, timeStyle }).format(date);
}

function rhiUxStatusItem({ icon = "•", label = "", value = "—", detail = "" } = {}) {
  const iconMarkup = /^mdi:/.test(String(icon || "")) ? `<ha-icon icon="${rhiUxEscape(icon)}"></ha-icon>` : rhiUxEscape(icon);
  return `<div class="rhiUxStatusItem"><span class="rhiUxStatusIcon">${iconMarkup}</span><div class="rhiUxStatusCopy"><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</div></div>`;
}

function rhiUxStatusGrid(items = []) {
  return `<section class="rhiUxStatusGrid">${items.map(rhiUxStatusItem).join("")}</section>`;
}

function rhiUxPageHero({ eyebrow = "", title = "", description = "", image = "", imageAlt = "", imageFocal = null } = {}) {
  // The owning domain may provide the photographed scene's factual focal point;
  // Core alone owns the rendered crop, overlay and responsive Hero geometry.
  const point = imageFocal && Number.isFinite(imageFocal.x) && Number.isFinite(imageFocal.y)
    ? ` style="object-position:${Math.max(0, Math.min(100, imageFocal.x))}% ${Math.max(0, Math.min(100, imageFocal.y))}%"`
    : "";
  return `<section class="rhiUxPageHero"><div class="rhiUxPageHeroCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${image ? `<div class="rhiUxPageHeroArt"><img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${point}></div>` : ""}</section>`;
}

function rhiUxState({ state = "unavailable", title = "Unavailable", detail = "" } = {}) {
  return `<div class="rhiUxState" data-state="${rhiUxEscape(state)}"><b>${rhiUxEscape(title)}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>`;
}

function rhiUxConclusion({ title = "", detail = "", label = "Conclusion" } = {}) {
  return `<section class="rhiUxConclusion"><div><small>${rhiUxEscape(label)}</small><h2>${rhiUxEscape(title)}</h2>${detail ? `<p>${rhiUxEscape(detail)}</p>` : ""}</div></section>`;
}

function rhiUxTechnicalFooter({ product = "", uxVersion = "", backendVersion = "", issue = "", severity = "" } = {}) {
  return `<footer class="rhiUxTechnicalFooter"><span>${rhiUxEscape(product)} UX ${rhiUxEscape(uxVersion)}</span><span>Backend ${rhiUxEscape(rhiUxDisplay(backendVersion,"Unknown"))}</span>${issue ? `<span data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(issue)}</span>` : ""}</footer>`;
}

function rhiUxCompanyBrand({ ariaLabel = "Robotix.be — DomotiX · Network · Security" } = {}) {
  return `<span class="rhiUxCompanyLogo" role="img" aria-label="${rhiUxEscape(ariaLabel)}">${RHI_UX_COMPANY_LOGO_SVG}</span>`;
}

function rhiUxDomainShell({ product = "Home Intelligence", domain = "", modules = [], activeModule = "", activeItem = "", compact = false, brandHtml = rhiUxCompanyBrand() } = {}) {
  const selected = modules.find(row => String(row.id || "") === String(activeModule || "")) || modules[0] || { items:[] };
  const moduleButtons = modules.map(row => {
    const active = String(row.id || "") === String(selected.id || "");
    return `<button type="button" class="rhiUxModuleTab${active ? " active" : ""}" data-rhi-module="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  const itemButtons = (selected.items || []).map(row => {
    const active = String(row.id || "") === String(activeItem || "");
    return `<button type="button" class="rhiUxDomainTab${active ? " active" : ""}" data-rhi-item="${rhiUxEscape(row.id || "")}"${row.target ? ` data-nav="${rhiUxEscape(row.target)}"` : ""}><span>${rhiUxEscape(row.label || row.id || "")}</span></button>`;
  }).join("");
  if (compact) return `<header class="rhiUxCompactDomainShell"><div class="rhiUxCompactIdentity"><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxCompactDomainTabs" aria-label="${rhiUxEscape(domain)}">${itemButtons}</nav>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
  return `<header class="rhiUxDomainShell"><div class="rhiUxProductArea"><div class="rhiUxDomainShellTop"><div class="rhiUxDomainIdentity"><span>${rhiUxEscape(product)}</span><strong>${rhiUxEscape(domain)}</strong></div><nav class="rhiUxModuleTabs" aria-label="Modules">${moduleButtons}</nav></div><div class="rhiUxDomainShellBottom"><nav class="rhiUxDomainTabs" aria-label="${rhiUxEscape(selected.label || domain || "Domain")} navigation">${itemButtons}</nav></div></div>${brandHtml ? `<div class="rhiUxCompanyBrand">${brandHtml}</div>` : ""}</header>`;
}


function rhiUxQuickActionBar({ label = "Quick actions", actions = [] } = {}) {
  const visibleActions = actions.filter(action => action?.visible !== false);
  if (!visibleActions.length) return "";
  return `<section class="rhiUxQuickActionBar" aria-label="${rhiUxEscape(label)}"><small>${rhiUxEscape(label)}</small><div class="rhiUxQuickActions">${visibleActions.map((action,index) => {
    const disabled = action.enabled === false || action.disabled === true;
    const reason = String(action.reason || "");
    return `<button type="button" class="rhiUxQuickAction${action.primary || index === 0 ? " primary" : ""}"${action.target ? ` data-nav="${rhiUxEscape(action.target)}"` : ""}${disabled ? " disabled" : ""}${reason ? ` title="${rhiUxEscape(reason)}"` : ""}>${action.icon ? `<ha-icon icon="${rhiUxEscape(action.icon)}"></ha-icon>` : ""}<span>${rhiUxEscape(action.label || "Open")}</span></button>`;
  }).join("")}</div></section>`;
}

function rhiUxContextBar({ label = "View", controls = [], controlsId = "" } = {}) {
  if (!Array.isArray(controls) || controls.length === 0) return "";
  const labelled = label ? `<small>${rhiUxEscape(label)}</small>` : "";
  const body = controls.filter(control => control?.visible !== false).map((control,index) => {
    const attrs = [];
    if (control.value !== undefined) attrs.push(`data-value="${rhiUxEscape(control.value)}"`);
    if (control.target) attrs.push(`data-nav="${rhiUxEscape(control.target)}"`);
    if (control.pressed !== undefined) attrs.push(`aria-pressed="${control.pressed ? "true" : "false"}"`);
    if (control.enabled === false || control.disabled) attrs.push("disabled");
    if (control.reason) attrs.push(`title="${rhiUxEscape(control.reason)}"`);
    const cls = `rhiUxContextControl${control.active || control.pressed ? " active" : ""}`;
    return `<button type="button" class="${cls}" ${attrs.join(" ")}>${rhiUxEscape(control.label || control.value || `Option ${index+1}`)}</button>`;
  }).join("");
  const idAttr = controlsId ? ` aria-controls="${rhiUxEscape(controlsId)}"` : "";
  return `<section class="rhiUxContextBar" aria-label="${rhiUxEscape(label || "View controls")}"${idAttr}>${labelled}<div class="rhiUxContextControls">${body}</div></section>`;
}


function rhiUxPageTemplate({ hero = "", status = "", actions = "", context = "", content = "", className = "" } = {}) {
  return `<main class="rhiUxPage rhiUxPageStack ${rhiUxEscape(className)}">${hero}${status}${actions}${context}<section class="rhiUxPageContent">${content}</section></main>`;
}


/* Shared presentation only. Domain adapters supply the factual values and safe actions. */
function rhiUxCompactAssetRow({
  name = "", visualHtml = "", context = "", power = "—", state = "",
  relationshipLabel = "", relationshipTarget = "", disclosureHtml = ""
} = {}) {
  const link = relationshipLabel && relationshipTarget
    ? `<button type="button" class="rhiUxAssetRelationshipLink" data-nav="${rhiUxEscape(relationshipTarget)}">${rhiUxEscape(relationshipLabel)}</button>`
    : (relationshipLabel ? `<span>${rhiUxEscape(relationshipLabel)}</span>` : "");
  return `<div class="rhiUxAssetRow">
    <div class="rhiUxAssetImage">${visualHtml}</div>
    <div class="rhiUxAssetRowIdentity"><strong class="rhiUxAssetName">${rhiUxEscape(name)}</strong>${context ? `<span class="rhiUxAssetContext">${rhiUxEscape(context)}</span>` : ""}${link ? `<div class="rhiUxAssetRowRelationship">${link}</div>` : ""}</div>
    <div class="rhiUxAssetLive"><strong class="rhiUxAssetPower">${rhiUxEscape(rhiUxDisplay(power))}</strong>${state ? `<span class="rhiUxAssetState">${rhiUxEscape(state)}</span>` : ""}</div>
    ${disclosureHtml ? `<div class="rhiUxAssetExpand">${disclosureHtml}</div>` : ""}
  </div>`;
}

function rhiUxAssetCardShell({ identity = "", facts = "", relationships = "", actions = "", details = "", feedback = "", className = "" } = {}) {
  const cls = ["rhiUxAssetCardShell", String(className || "").trim()].filter(Boolean).join(" ");
  const body = [
    identity ? `<div class="rhiUxAssetCardIdentity">${identity}</div>` : "",
    facts ? `<div class="rhiUxAssetCardFacts">${facts}</div>` : "",
    relationships ? `<div class="rhiUxAssetCardRelationships">${relationships}</div>` : "",
    actions ? `<div class="rhiUxAssetCardActions">${actions}</div>` : "",
    details ? `<div class="rhiUxAssetCardDetails">${details}</div>` : "",
    feedback ? `<div class="rhiUxAssetCardFeedback">${feedback}</div>` : ""
  ].join("");
  return `<article class="${rhiUxEscape(cls)}">${body}</article>`;
}

function rhiUxAssetIdentity({ eyebrow = "", title = "", subtitle = "", visual = "" } = {}) {
  return `<header class="rhiUxAssetIdentity">${visual ? `<div class="rhiUxAssetVisual">${visual}</div>` : ""}<div class="rhiUxAssetIdentityCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<h2>${rhiUxEscape(title)}</h2>${subtitle ? `<p>${rhiUxEscape(subtitle)}</p>` : ""}</div></header>`;
}

function rhiUxAssetFactGrid(items = []) {
  return `<div class="rhiUxAssetFactGrid">${items.map(item => `<div class="rhiUxAssetFact"><small>${rhiUxEscape(item?.label || "")}</small><b>${rhiUxEscape(rhiUxDisplay(item?.value))}</b>${item?.detail ? `<span>${rhiUxEscape(item.detail)}</span>` : ""}</div>`).join("")}</div>`;
}

function rhiUxAssetRelationship({ label = "", value = "", detail = "", target = "" } = {}) {
  return `<div class="rhiUxAssetRelationship"><div><small>${rhiUxEscape(label)}</small><b>${rhiUxEscape(rhiUxDisplay(value))}</b>${detail ? `<span>${rhiUxEscape(detail)}</span>` : ""}</div>${target ? `<button type="button" data-nav="${rhiUxEscape(target)}">Open</button>` : ""}</div>`;
}

function rhiUxDomainIcon(domain = "") {
  return ({security:"mdi:shield-home-outline",comfort:"mdi:sofa-outline",climate:"mdi:thermometer",energy:"mdi:lightning-bolt-outline",mobility:"mdi:car-outline",wellness:"mdi:waves",multimedia:"mdi:television",appliances:"mdi:washing-machine",infrastructure:"mdi:lan",home:"mdi:home-outline"})[String(domain)] || "mdi:shape-outline";
}

function rhiUxAssetDisclosure({ title = "Details", summary = "", content = "", open = false, icon = "", subtitle = "", value = "", severity = "" } = {}) {
  if (icon) return `<details class="rhiUxAssetDisclosure rhiUxDomainDisclosure"${open ? " open" : ""}><summary><ha-icon icon="${rhiUxEscape(icon)}"></ha-icon><span class="rhiUxDomainDisclosureIdentity"><strong>${rhiUxEscape(title)}</strong>${subtitle ? `<small>${rhiUxEscape(subtitle)}</small>` : ""}</span>${value !== "" ? `<span class="rhiUxDomainDisclosureValue" data-severity="${rhiUxEscape(severity)}">${rhiUxEscape(value)}</span>` : ""}<ha-icon class="rhiUxDomainDisclosureChevron" icon="mdi:chevron-right"></ha-icon></summary><div>${content}</div></details>`;
  const detail = summary === undefined || summary === null || summary === "" ? "" : ` · ${rhiUxEscape(summary)}`;
  return `<details class="rhiUxAssetDisclosure"${open ? " open" : ""}><summary>${rhiUxEscape(title)}${detail}</summary><div>${content}</div></details>`;
}

function rhiUxWriteFeedback({ state = "idle", message = "" } = {}) {
  if (!message) return "";
  return `<div class="rhiUxWriteFeedback" data-state="${rhiUxEscape(state)}" role="status">${rhiUxEscape(message)}</div>`;
}




const RHI_UX_NAVIGATION_STORAGE_KEY = "rhi.navigation.registry.v1";

function rhiUxReadNavigationRegistry(storage = globalThis?.localStorage) {
  try {
    const raw = storage?.getItem?.(RHI_UX_NAVIGATION_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : {};
  } catch (_) {
    return {};
  }
}

function rhiUxRegisterDomainNavigation({ domain = "", assetDetailTemplate = "" } = {}, storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const template = String(assetDetailTemplate || "").trim();
  if (!/^[a-z0-9][a-z0-9_-]*$/.test(key)) return false;
  if (!template || !template.includes("{asset_id}")) return false;
  if (/^https?:\/\//i.test(template)) return false;
  try {
    const registry = rhiUxReadNavigationRegistry(storage);
    registry[key] = { asset_detail_template:template };
    storage?.setItem?.(RHI_UX_NAVIGATION_STORAGE_KEY, JSON.stringify(registry));
    return true;
  } catch (_) {
    return false;
  }
}

function rhiUxResolveDomainAssetNavigation(domain = "", assetId = "", storage = globalThis?.localStorage) {
  const key = String(domain || "").trim();
  const id = String(assetId || "").trim();
  if (!key || !id) return "";
  const row = rhiUxReadNavigationRegistry(storage)[key];
  const template = String(row?.asset_detail_template || "");
  if (!template.includes("{asset_id}")) return "";
  return template.replaceAll("{asset_id}", encodeURIComponent(id));
}


function rhiUxVisualPickerStyles() {
  return `
.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}
.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line,#e5ebf3);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}
.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}
.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}
.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}
.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}
.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}
.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}
.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}
.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}
.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}
.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}
@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}
`;
}

function rhiUxVisualPickerShell({
  eyebrow = "Appearance",
  title = "Choose appearance",
  description = "",
  filtersHtml = "",
  choicesHtml = "",
  refineHtml = "",
  selectedHtml = "",
  resetHtml = "",
  cancelHtml = "",
  saveHtml = "",
  modal = false,
  closeHtml = ""
} = {}) {
  const panel = `<section class="rhiUxVisualPickerPanel" role="${modal ? "dialog" : "region"}"${modal ? ' aria-modal="true"' : ""}>
    <header class="rhiUxVisualPickerHead"><div><small>${rhiUxEscape(eyebrow)}</small><h3>${rhiUxEscape(title)}</h3>${description ? `<p>${rhiUxEscape(description)}</p>` : ""}</div>${closeHtml}</header>
    ${filtersHtml ? `<div class="rhiUxVisualPickerFilters">${filtersHtml}</div>` : ""}
    <div class="rhiUxVisualChoiceGrid">${choicesHtml}</div>
    ${refineHtml ? `<div class="rhiUxVisualPickerRefine">${refineHtml}</div>` : ""}
    <footer class="rhiUxVisualPickerFooter">${resetHtml}<span class="rhiUxVisualPickerSpacer"></span>${selectedHtml}${cancelHtml}${saveHtml}</footer>
  </section>`;
  return modal ? `<div class="rhiUxVisualPickerBackdrop">${panel}</div>` : panel;
}


function rhiUxVisualFilterButtons({ values = [], active = "all", allLabel = "All", attribute = "data-rhi-visual-filter" } = {}) {
  const rows = [{ value:"all", label:allLabel }, ...values.map(value => typeof value === "object" ? value : { value, label:value })];
  return rows.map(row => { const value=String(row?.value ?? ""); const label=String(row?.label ?? value); const selected=value===String(active ?? "all"); return `<button type="button" class="${selected ? "selected" : ""}" ${rhiUxEscape(attribute)}="${rhiUxEscape(value)}" aria-pressed="${selected ? "true" : "false"}">${rhiUxEscape(label)}</button>`; }).join("");
}
function rhiUxVisualChoice({ id = "", image = "", imageAlt = "", eyebrow = "", label = "", detail = "", selected = false, imageStyle = "", attributes = {} } = {}) {
  const attrs=Object.entries(attributes || {}).filter(([key])=>/^data-[a-z0-9_-]+$/i.test(String(key))).map(([key,value])=>`${rhiUxEscape(key)}="${rhiUxEscape(value)}"`).join(" "); const style=imageStyle ? ` style="${rhiUxEscape(imageStyle)}"` : "";
  return `<button type="button" class="rhiUxVisualChoice${selected ? " selected" : ""}" data-rhi-visual-choice="${rhiUxEscape(id)}" ${attrs} aria-pressed="${selected ? "true" : "false"}><span class="rhiUxVisualChoiceImage">${image ? `<img src="${rhiUxEscape(image)}" alt="${rhiUxEscape(imageAlt)}"${style}>` : ""}</span><span class="rhiUxVisualChoiceCopy">${eyebrow ? `<small>${rhiUxEscape(eyebrow)}</small>` : ""}<b>${rhiUxEscape(label)}</b>${detail ? `<em>${rhiUxEscape(detail)}</em>` : ""}</span></button>`;
}
function rhiUxVisualSelect({ label = "", value = "", options = [], placeholder = "", disabled = false, attribute = "data-rhi-visual-select" } = {}) {
  const current=String(value ?? ""); const first=placeholder ? `<option value="" ${current ? "" : "selected"} disabled>${rhiUxEscape(placeholder)}</option>` : ""; const rows=options.map(row=>typeof row==="object" ? row : {value:row,label:row}).map(row=>`<option value="${rhiUxEscape(row.value)}" ${String(row.value)===current ? "selected" : ""}>${rhiUxEscape(row.label ?? row.value)}</option>`).join(""); return `<label><span>${rhiUxEscape(label)}</span><select ${rhiUxEscape(attribute)}="1" ${disabled ? "disabled" : ""}>${first}${rows}</select></label>`;
}

const RHI_BUNDLED_CORE_CSS="/* RHI UX Core 1.6.7 */\n:host,.rhi-ux-root{\n  --rhi-color-primary:#1467F5;\n  --rhi-color-primary-soft:#EAF3FF;\n  --rhi-color-text:#0F172A;\n  --rhi-color-muted:#64748B;\n  --rhi-color-muted-soft:#758399;\n  --rhi-color-line:#DCE5EF;\n  --rhi-color-line-soft:#EAF0F6;\n  --rhi-color-surface:#FFFFFF;\n  --rhi-color-surface-soft:#F8FAFC;\n  --rhi-color-ok:#22C55E;\n  --rhi-color-attention:#F59E0B;\n  --rhi-color-error:#B42318;\n  --rhi-color-unknown:#94A3B8;\n\n  --rhi-font-family:var(--ha-font-family-body,Roboto,Noto,sans-serif);\n  --rhi-font-family-mono:var(--ha-font-family-code,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);\n  --rhi-font-display:clamp(29px,2.55vw,42px);\n  --rhi-font-section:clamp(18px,1.4vw,22px);\n  --rhi-font-card:15px;\n  --rhi-font-body:12.5px;\n  --rhi-font-small:11px;\n  --rhi-font-label:10.5px;\n  --rhi-font-value:13px;\n  --rhi-font-diagnostic:10px;\n  --rhi-weight-regular:400;\n  --rhi-weight-medium:500;\n  --rhi-weight-strong:600;\n  --rhi-line-height-tight:1.15;\n  --rhi-line-height-body:1.42;\n\n  --rhi-space-1:4px;\n  --rhi-space-2:7px;\n  --rhi-space-3:10px;\n  --rhi-space-4:14px;\n  --rhi-space-5:18px;\n  --rhi-space-6:24px;\n  --rhi-radius-sm:9px;\n  --rhi-radius-md:12px;\n  --rhi-radius-lg:16px;\n  --rhi-radius-xl:20px;\n  --rhi-shadow-sm:0 4px 14px rgba(21,61,115,.025);\n  --rhi-shadow-md:0 7px 20px rgba(15,35,80,.035);\n  --rhi-page-max:1640px;\n  --rhi-page-pad-x:24px;\n  --rhi-page-pad-y:14px;\n  --rhi-control-h:38px;\n  --rhi-icon-action:18px;\n  --rhi-icon-status:24px;\n  --rhi-break-phone:430px;\n  --rhi-break-tablet:760px;\n  --rhi-break-desktop:1024px;\n  --rhi-domain-accent:var(--rhi-color-primary);\n\n  color:var(--rhi-color-text);\n  font-family:var(--rhi-font-family);\n  font-size:var(--rhi-font-body);\n  font-weight:var(--rhi-weight-regular);\n  line-height:var(--rhi-line-height-body);\n}\n\n.rhiUxDomainShell{\n  --rhi-nav-active-bg:var(--rhi-color-primary-soft);\n  --rhi-nav-active-border:#CFDEF1;\n  --rhi-nav-active-text:#0F4CA4;\n  position:relative;display:grid;grid-template-columns:minmax(0,1fr) clamp(190px,23%,280px);\n  width:100%;margin:0 0 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-xl);\n  background:linear-gradient(180deg,rgba(255,255,255,.96),rgba(249,251,254,.91));box-shadow:var(--rhi-shadow-md);overflow:hidden;\n}\n.rhiUxProductArea{min-width:0;overflow:hidden}\n.rhiUxDomainShellTop{min-height:68px;display:grid;grid-template-columns:minmax(168px,.52fr) minmax(0,1.48fr);align-items:center;gap:14px;padding:10px 22px 9px}\n.rhiUxDomainIdentity{display:grid;align-content:center;gap:2px;min-width:0;min-height:48px;padding:2px 0 0 4px}\n.rhiUxDomainIdentity span{font-size:13px;line-height:1.15;font-weight:var(--rhi-weight-regular);color:#58708F;white-space:nowrap}\n.rhiUxDomainIdentity strong{font-size:21px;line-height:1.03;letter-spacing:.045em;font-weight:var(--rhi-weight-strong);color:#0B467F;white-space:nowrap}\n.rhiUxModuleTabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;min-width:0}\n/* A one-module product has only perspective tabs; the extra module nav would duplicate it. */\n.rhiUxModuleTabs:has(>.rhiUxModuleTab:only-child){display:none}\n.rhiUxDomainShellTop:has(>.rhiUxModuleTabs>.rhiUxModuleTab:only-child){grid-template-columns:minmax(0,1fr)}\n.rhiUxModuleTab,.rhiUxDomainTab{appearance:none;border:0;background:transparent;font:inherit;color:#53647D;cursor:pointer;white-space:nowrap}\n.rhiUxModuleTab{min-height:40px;border-radius:12px;padding:8px;font-size:12px;font-weight:var(--rhi-weight-medium)}\n.rhiUxModuleTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border),0 6px 16px rgba(15,23,42,.035)}\n.rhiUxDomainShellBottom{padding:5px 22px 7px;border-top:1px solid var(--rhi-color-line-soft);background:rgba(255,255,255,.52);min-height:46px;box-sizing:border-box}\n.rhiUxDomainTabs{display:flex;align-items:center;gap:10px;min-height:34px;overflow-x:auto;scrollbar-width:none}\n.rhiUxDomainTabs::-webkit-scrollbar{display:none}\n.rhiUxDomainTab{flex:0 0 auto;min-height:34px;border-radius:11px;padding:7px 12px;font-size:11.5px;font-weight:var(--rhi-weight-medium);color:#5F6D80}\n.rhiUxDomainTab.active{background:var(--rhi-nav-active-bg);color:var(--rhi-nav-active-text);box-shadow:inset 0 0 0 1px var(--rhi-nav-active-border)}\n.rhiUxCompanyBrand{min-width:0;border-left:1px solid var(--rhi-color-line-soft);display:grid;place-items:center;padding:10px 16px;background:linear-gradient(180deg,rgba(252,254,255,.78),rgba(247,250,253,.58))}\n.rhiUxCompanyLogo{display:block;width:min(100%,250px);max-height:116px;line-height:0;overflow:hidden}\n.rhiUxCompanyLogo svg{display:block;width:100%;height:auto;max-height:116px;object-fit:contain;object-position:center}\n\n/* Canonical page stack: visual order is invariant across domains. */\n.rhiUxPageStack{display:flex;flex-direction:column}\n.rhiUxPageStack>.rhiUxPageHero{order:1}\n.rhiUxPageStack>.rhiUxStatusGrid{order:2}\n.rhiUxPageStack>.rhiUxQuickActionBar{order:3}\n\n/* Canonical page hero: image is one background layer, never a split side panel. */\n.rhiUxPageHero{\n  position:relative;display:block;height:146px;min-height:146px;overflow:hidden;\n  border:0;border-radius:var(--rhi-radius-lg);background:#fff;box-shadow:none;margin:0;\n}\n.rhiUxPageHeroCopy{\n  position:relative;z-index:4;width:min(48%,650px);max-width:none;padding:20px 18px 18px 22px;box-sizing:border-box;\n}\n.rhiUxPageHeroCopy>small{display:none}\n.rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{\n  margin:4px 0 8px;font-size:var(--rhi-font-display);line-height:1.02;letter-spacing:-.038em;\n  color:#0B1739;font-weight:var(--rhi-weight-strong);\n}\n.rhiUxPageHeroCopy p{\n  margin:0;max-width:520px;font-size:clamp(12.5px,1.05vw,15px);line-height:var(--rhi-line-height-body);\n  color:#536781;font-weight:var(--rhi-weight-regular);\n}\n.rhiUxPageHeroArt{position:absolute;z-index:1;inset:0 0 0 28%;display:block;overflow:hidden;pointer-events:none}\n.rhiUxPageHeroArt:before{\n  content:\"\";display:block;position:absolute;z-index:2;inset:0;\n  background:linear-gradient(90deg,#fff 0%,rgba(255,255,255,.95) 8%,rgba(255,255,255,.62) 19%,rgba(255,255,255,.10) 38%,rgba(255,255,255,0) 57%);\n}\n.rhiUxPageHeroArt img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 52%;transform:none}\n\n/* One canonical page status layer. */\n.rhiUxStatusGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:7px 0 0;padding:0;border:0;background:transparent;box-shadow:none}\n.rhiUxStatusItem{\n  min-width:0;min-height:68px;display:grid;grid-template-columns:44px minmax(0,1fr);gap:10px;align-items:center;\n  padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:#fff;box-shadow:var(--rhi-shadow-md);\n}\n.rhiUxStatusIcon{width:36px;height:36px;border-radius:11px;display:flex;align-items:center;justify-content:center;background:#F0F5FC;color:#355D96;font-size:18px}\n.rhiUxStatusIcon ha-icon{--mdc-icon-size:var(--rhi-icon-status)}\n.rhiUxStatusCopy{min-width:0;display:block}\n.rhiUxStatusCopy small{display:block;margin:0 0 2px;color:#476487;font-size:var(--rhi-font-label);font-weight:var(--rhi-weight-medium);line-height:1.2}\n.rhiUxStatusCopy b{display:block;margin:0 0 2px;color:var(--rhi-color-text);font-size:clamp(14px,1.12vw,17px);font-weight:var(--rhi-weight-strong);line-height:1.12;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.rhiUxStatusCopy em{display:block;margin-top:2px;color:var(--rhi-color-muted);font-size:var(--rhi-font-small);font-style:normal;font-weight:var(--rhi-weight-regular);line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n\n/* Canonical page-level quick actions. */\n.rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{\n  min-height:48px;padding:5px 8px;margin:7px 0 0;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;\n  font-weight:var(--rhi-weight-medium);margin-right:2px;white-space:nowrap;\n}\n.rhiUxQuickActions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0}\n.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{\n  height:36px;min-height:36px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#125DB7;\n  box-shadow:none;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 12px;\n  display:inline-flex;align-items:center;justify-content:center;gap:7px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxQuickAction.primary,.rhiUxQuickActionBar button:first-of-type,.rhiEnergyQuickActions .hiAction:first-of-type,.rhi-top-action.primary{\n  background:var(--rhi-color-primary);border-color:var(--rhi-color-primary);color:#fff;\n}\n.rhiUxQuickAction:disabled,.rhiEnergyQuickActions .hiAction:disabled,.rhi-top-action:disabled{opacity:.46}\n\n/* Canonical body grammar. */\n.rhiUxDomainBody{font-family:var(--rhi-font-family);color:var(--rhi-color-text);font-size:var(--rhi-font-body);line-height:var(--rhi-line-height-body)}\n.rhiUxDomainBody button,.rhiUxDomainBody select,.rhiUxDomainBody input,.rhiUxDomainBody textarea{font-family:inherit}\n.rhiUxPanel,.rhiUxDomainBody .panel,.rhiUxDomainBody .info,.rhiUxDomainBody .summary,.rhiUxDomainBody .ov-panel{\n  border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm);\n}\n.rhiUxPanel{padding:14px 16px}\n.rhiUxDomainBody .panel h2,.rhiUxDomainBody .info h2,.rhiUxDomainBody .summary h2,.rhiUxDomainBody .ov-panel h2{\n  font-size:var(--rhi-font-section);font-weight:var(--rhi-weight-strong);line-height:var(--rhi-line-height-tight);letter-spacing:-.02em;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel h3,.rhiUxDomainBody .info h3,.rhiUxDomainBody .summary h3,.rhiUxDomainBody .ov-panel h3{\n  font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);line-height:1.2;color:var(--rhi-color-text);\n}\n.rhiUxDomainBody .panel p,.rhiUxDomainBody .info p,.rhiUxDomainBody .summary p,.rhiUxDomainBody .ov-panel p{\n  font-size:var(--rhi-font-body);font-weight:var(--rhi-weight-regular);line-height:var(--rhi-line-height-body);color:var(--rhi-color-muted);\n}\n.rhiUxDataList{display:grid;gap:6px}\n.rhiUxDataRow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:center;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft)}\n.rhiUxState{display:grid;gap:4px;padding:14px 16px;border:1px dashed var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft);color:var(--rhi-color-muted)}\n.rhiUxState b{color:var(--rhi-color-text);font-size:13px}\n.rhiUxState[data-state=\"attention\"]{border-color:#F6D48C;background:#FFFBEB}\n.rhiUxState[data-state=\"error\"]{border-color:#F1B8B4;background:#FFF7F7}\n.rhiUxConclusion{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;margin:8px 0 0;padding:10px 12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:linear-gradient(135deg,rgba(255,255,255,.98),rgba(247,250,252,.96))}\n.rhiUxConclusion small{font-size:var(--rhi-font-label);letter-spacing:.1em;text-transform:uppercase;color:var(--rhi-color-muted)}\n.rhiUxConclusion h2{font-size:var(--rhi-font-card);line-height:1.2;margin:1px 0 2px}\n.rhiUxConclusion p{font-size:var(--rhi-font-small);line-height:1.3;margin:0;color:var(--rhi-color-muted)}\n.rhiUxTechnicalFooter{display:flex;justify-content:center;flex-wrap:wrap;gap:4px 9px;margin:6px 0 0;padding:3px 2px 0;border-top:1px solid rgba(148,163,184,.20);color:#94A3B8;font-size:9px;line-height:1.2}\n.rhiUxTechnicalFooter span+span:before{content:\"·\";margin-right:9px;color:#CBD5E1}\n.rhiUxTechnicalFooter [data-severity=\"warning\"]{color:#B7791F;font-weight:var(--rhi-weight-strong)}\n.rhiUxTechnicalFooter [data-severity=\"error\"]{color:var(--rhi-color-error);font-weight:var(--rhi-weight-strong)}\n\n@media(max-width:1180px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:18px}\n  .rhiUxPageHero{height:140px;min-height:140px}\n  .rhiUxPageHeroCopy{width:51%;padding:18px 14px 16px 18px}\n  .rhiUxPageHeroArt{inset:0 0 0 30%}\n  .rhiUxStatusItem{grid-template-columns:40px minmax(0,1fr);padding:9px 10px;min-height:66px}\n  .rhiUxStatusIcon{width:37px;height:37px}\n}\n@media(max-width:760px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:10px;--rhi-page-pad-y:9px;--rhi-font-body:12px;--rhi-font-small:10.75px}\n  .rhiUxDomainShell{grid-template-columns:1fr}.rhiUxCompanyBrand{display:none}.rhiUxDomainShellTop{grid-template-columns:1fr;padding:10px 12px}.rhiUxDomainIdentity{min-height:auto}.rhiUxDomainShellBottom{padding:7px 12px 9px}\n  .rhiUxPageHero{height:128px;min-height:128px;border-radius:14px}\n  .rhiUxPageHeroCopy{width:59%;padding:18px 9px 16px 13px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:27px;letter-spacing:-.032em}\n  .rhiUxPageHeroCopy p{font-size:11px;line-height:1.32;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}\n  .rhiUxPageHeroArt{inset:0 0 0 34%}\n  .rhiUxStatusGrid{grid-template-columns:repeat(2,minmax(0,1fr))}\n  .rhiUxStatusItem{min-height:74px;grid-template-columns:34px minmax(0,1fr);gap:7px;padding:8px}\n  .rhiUxStatusIcon{width:32px;height:32px;border-radius:9px}.rhiUxStatusIcon ha-icon{--mdc-icon-size:20px}\n  .rhiUxQuickActionBar,.rhiEnergyQuickActions,.rhi-top-actions{overflow-x:auto;flex-wrap:nowrap}\n  .rhiUxQuickActionBar>small,.rhiEnergyQuickActions>small,.rhi-top-actions-title,.rhiUxQuickAction,.rhiUxQuickActionBar button,.rhiEnergyQuickActions .hiAction,.rhi-top-action{flex:0 0 auto}\n  .rhiUxConclusion{grid-template-columns:1fr}\n}\n@media(max-width:430px){\n  :host,.rhi-ux-root{--rhi-page-pad-x:8px;--rhi-page-pad-y:8px}\n  .rhiUxPageHero{height:118px;min-height:118px}\n  .rhiUxPageHeroCopy{width:64%;padding:16px 8px 14px 11px}\n  .rhiUxPageHeroCopy h1,.rhiUxPageHeroCopy h2{font-size:24px}\n  .rhiUxPageHeroCopy p{font-size:10.5px;-webkit-line-clamp:2}\n  .rhiUxPageHeroArt{inset:0 0 0 38%}\n  .rhiUxStatusGrid{grid-template-columns:1fr 1fr}\n}\n\n/* Optional body/section-scoped view and filter controls. */\n.rhiUxContextBar{\n  min-height:42px;padding:4px 7px;margin:0 0 8px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);\n  background:#fff;box-shadow:var(--rhi-shadow-sm);display:flex;align-items:center;gap:7px;flex-wrap:wrap;\n}\n.rhiUxContextBar>small{\n  font-size:var(--rhi-font-label);letter-spacing:.10em;text-transform:uppercase;color:#476487;font-weight:var(--rhi-weight-medium);white-space:nowrap;\n}\n.rhiUxContextControls{display:flex;align-items:center;gap:6px;flex-wrap:wrap}\n.rhiUxContextControl{\n  min-height:32px;border:1px solid #D6E0EB;border-radius:9px;background:#fff;color:#355D96;font:inherit;font-size:11.5px;font-weight:var(--rhi-weight-medium);padding:0 11px;cursor:pointer;white-space:nowrap;\n}\n.rhiUxContextControl.active,.rhiUxContextControl[aria-pressed=\"true\"]{background:var(--rhi-color-primary-soft);border-color:#CFDEF1;color:#0F4CA4}\n.rhiUxContextControl:disabled{opacity:.46}\n@media(max-width:760px){.rhiUxContextBar{overflow-x:auto;flex-wrap:nowrap}.rhiUxContextBar>small,.rhiUxContextControls,.rhiUxContextControl{flex:0 0 auto}}\n\n/* Canonical cross-domain appearance picker. Domains own catalogs and persistence. */\n.rhiUxVisualPickerBackdrop{position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,.44);display:grid;place-items:center;padding:20px}\n.rhiUxVisualPickerPanel{width:min(920px,94vw);max-height:min(82vh,760px);overflow:hidden;background:#fff;border:1px solid var(--rhi-color-line);border-radius:20px;box-shadow:0 30px 80px rgba(15,23,42,.24);padding:16px;box-sizing:border-box;display:grid;grid-template-rows:auto auto minmax(0,1fr) auto auto;gap:10px}\n.rhiUxVisualPickerHead{display:flex;align-items:flex-start;justify-content:space-between;gap:18px;min-height:0}\n.rhiUxVisualPickerHead small{font-size:var(--rhi-font-label);font-weight:800;letter-spacing:.12em;color:#64748b}.rhiUxVisualPickerHead h3{margin:2px 0 0;font-size:20px}.rhiUxVisualPickerHead p{margin:3px 0 0;font-size:11px;color:#64748b}\n.rhiUxVisualPickerFilters{display:flex;gap:6px;flex-wrap:wrap;margin:0;min-height:0}\n.rhiUxVisualPickerFilters button{border:1px solid #dbe3ee;background:#fff;border-radius:999px;padding:5px 10px;font-size:11px;font-weight:700;cursor:pointer}.rhiUxVisualPickerFilters button.selected{border-color:#93c5fd;background:#eff6ff;color:#1d4ed8}\n.rhiUxVisualChoiceGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:142px;gap:8px;margin:0;overflow-y:auto;overscroll-behavior:contain;padding:2px 3px 4px 1px;align-content:start}\n.rhiUxVisualChoice{height:142px;min-height:142px;max-height:142px;display:grid;grid-template-rows:86px minmax(0,1fr);gap:6px;align-items:stretch;text-align:left;border:1px solid #e2e8f0;background:#fff;border-radius:12px;padding:8px;cursor:pointer;overflow:hidden}.rhiUxVisualChoice:hover{border-color:#93c5fd;background:#f8fbff}.rhiUxVisualChoice.selected{border-color:#2563eb;box-shadow:0 0 0 2px rgba(37,99,235,.12);background:#f8fbff}\n.rhiUxVisualChoiceImage{width:100%;height:86px;min-width:0;min-height:86px;max-width:none;max-height:86px;display:grid;place-items:center;overflow:hidden}.rhiUxVisualChoiceImage img{display:block;width:100%;height:100%;min-width:0;min-height:0;max-width:100%;max-height:100%;object-fit:contain;object-position:center}\n.rhiUxVisualChoiceCopy{min-width:0;align-self:end}.rhiUxVisualChoiceCopy small,.rhiUxVisualChoiceCopy b,.rhiUxVisualChoiceCopy em{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.rhiUxVisualChoiceCopy small{font-size:var(--rhi-font-label);color:#64748b;text-transform:uppercase}.rhiUxVisualChoiceCopy b{font-size:12px;margin-top:1px}.rhiUxVisualChoiceCopy em{font-size:var(--rhi-font-small);color:#64748b;font-style:normal;margin-top:1px}\n.rhiUxVisualPickerRefine{display:grid;grid-template-columns:repeat(4,minmax(120px,1fr));gap:8px;margin:0}.rhiUxVisualPickerRefine label span{display:block;font-size:var(--rhi-font-label);color:#64748b;margin-bottom:3px}.rhiUxVisualPickerRefine select{width:100%;height:34px;border:1px solid #dbe3ee;border-radius:8px;background:#fff;padding:0 8px}\n.rhiUxVisualPickerFooter{display:flex;align-items:center;gap:8px;margin:0;padding-top:9px;border-top:1px solid #edf1f6}.rhiUxVisualPickerSpacer{flex:1}.rhiUxVisualPickerFooter button{height:34px;border:1px solid #dbe3ee;border-radius:9px;background:#fff;padding:0 12px;font-size:var(--rhi-font-small);font-weight:700}.rhiUxVisualPickerFooter button.primary{background:#0b65ea;color:#fff;border-color:#0b65ea}.rhiUxVisualPickerFooter button:disabled{opacity:.45}\n@media(max-width:900px){.rhiUxVisualChoiceGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:560px){.rhiUxVisualPickerBackdrop{padding:8px}.rhiUxVisualPickerPanel{width:96vw;max-height:88vh;padding:12px}.rhiUxVisualChoiceGrid{grid-template-columns:1fr;grid-auto-rows:116px}.rhiUxVisualChoice{height:116px;min-height:116px;max-height:116px;grid-template-columns:94px minmax(0,1fr);grid-template-rows:1fr}.rhiUxVisualChoiceImage{width:94px;height:86px;min-width:94px;max-width:94px}.rhiUxVisualChoiceCopy{align-self:center}.rhiUxVisualPickerRefine{grid-template-columns:1fr 1fr}.rhiUxVisualPickerFooter{flex-wrap:wrap}}\n\n\n/* Canonical page and asset composition primitives. */\n.rhiUxPage{display:block;width:100%;max-width:var(--rhi-page-max);margin:0 auto;padding:var(--rhi-page-pad-y) var(--rhi-page-pad-x);box-sizing:border-box}\n.rhiUxPageContent{display:grid;gap:var(--rhi-space-3);margin-top:var(--rhi-space-3)}\n.rhiUxAssetCardShell{display:grid;gap:var(--rhi-space-3);min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface);box-shadow:var(--rhi-shadow-sm)}\n.rhiUxAssetCardIdentity,.rhiUxAssetCardFacts,.rhiUxAssetCardRelationships,.rhiUxAssetCardActions,.rhiUxAssetCardDetails,.rhiUxAssetCardFeedback{min-width:0}\n.rhiUxAssetCardRelationships{display:grid;gap:var(--rhi-space-2)}\n.rhiUxAssetCardActions{display:flex;align-items:center;gap:var(--rhi-space-2);flex-wrap:wrap}\n.rhiUxAssetCardDetails:empty,.rhiUxAssetCardFeedback:empty{display:none}\n.rhiUxAssetIdentity{display:grid;grid-template-columns:auto minmax(0,1fr);gap:12px;align-items:center;min-width:0}\n.rhiUxAssetVisual{width:72px;height:58px;display:grid;place-items:center;overflow:hidden}\n.rhiUxAssetVisual img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetIdentityCopy{min-width:0}.rhiUxAssetIdentityCopy small{display:block;color:var(--rhi-color-muted);font-size:var(--rhi-font-label);text-transform:uppercase;letter-spacing:.08em}\n.rhiUxAssetIdentityCopy h2{margin:2px 0;font-size:var(--rhi-font-section);line-height:1.12}.rhiUxAssetIdentityCopy p{margin:0;color:var(--rhi-color-muted);font-size:var(--rhi-font-body)}\n.rhiUxAssetFactGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--rhi-space-2)}\n.rhiUxAssetFact{min-width:0;padding:9px 10px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface)}\n.rhiUxAssetFact small,.rhiUxAssetFact b,.rhiUxAssetFact span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.rhiUxAssetFact small{font-size:var(--rhi-font-label);color:var(--rhi-color-muted)}.rhiUxAssetFact b{margin-top:2px;font-size:13px}.rhiUxAssetFact span{margin-top:2px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetRelationship{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:9px 10px;border:1px solid var(--rhi-color-line-soft);border-radius:var(--rhi-radius-md);background:var(--rhi-color-surface-soft)}\n.rhiUxAssetRelationship small,.rhiUxAssetRelationship b,.rhiUxAssetRelationship span{display:block}.rhiUxAssetRelationship small,.rhiUxAssetRelationship span{color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n.rhiUxAssetDisclosure{border-top:1px solid var(--rhi-color-line-soft);padding-top:8px}.rhiUxAssetDisclosure summary{cursor:pointer;font-weight:var(--rhi-weight-medium)}\n.rhiUxAssetDisclosure>div{padding-top:8px}\n.rhiUxWriteFeedback{margin-top:6px;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}.rhiUxWriteFeedback[data-state=\"success\"]{color:#15803D}.rhiUxWriteFeedback[data-state=\"error\"]{color:var(--rhi-color-error)}\n@media(max-width:760px){.rhiUxAssetCardShell{padding:10px}.rhiUxAssetFactGrid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:430px){.rhiUxAssetCardShell{gap:var(--rhi-space-2);padding:9px}.rhiUxAssetFactGrid{grid-template-columns:1fr 1fr}}\n\n\n/* Compact asset grammar. Opt-in: existing page heroes, navigation and panels are unchanged.\n   Domains own asset facts and relationships; Core only lays out their presentation. */\n.rhiUxAssetRow{\n  display:grid;grid-template-columns:52px minmax(0,1fr) minmax(76px,max-content) auto;\n  align-items:center;gap:10px;min-width:0;padding:8px 10px;\n  border-bottom:1px solid var(--rhi-color-line-soft);\n}\n.rhiUxAssetRow:last-child{border-bottom:0}\n.rhiUxAssetImage{\n  display:flex;align-items:center;justify-content:center;width:52px;height:52px;\n  border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface-soft);overflow:hidden;\n}\n.rhiUxAssetImage img{display:block;width:100%;height:100%;object-fit:contain}\n.rhiUxAssetRowIdentity{display:grid;gap:3px;min-width:0}\n.rhiUxAssetName{font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxAssetContext,.rhiUxAssetRowRelationship{font-size:var(--rhi-font-small);color:var(--rhi-color-muted);line-height:1.25}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink{color:var(--rhi-color-primary);text-decoration:underline;text-underline-offset:2px}\n.rhiUxAssetRowRelationship .rhiUxAssetRelationshipLink:focus-visible{outline:2px solid var(--rhi-color-primary);outline-offset:3px}\n.rhiUxAssetLive{display:grid;justify-items:end;gap:3px;text-align:right;min-width:76px}\n.rhiUxAssetPower{font-size:var(--rhi-font-card);font-weight:var(--rhi-weight-strong);font-variant-numeric:tabular-nums;white-space:nowrap}\n.rhiUxAssetState{font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxAssetExpand{display:flex;align-items:center;justify-content:center;min-width:32px;min-height:36px}\n@media(max-width:430px){\n  .rhiUxAssetRow{grid-template-columns:42px minmax(0,1fr) minmax(64px,max-content) auto;gap:7px;padding:7px 5px}\n  .rhiUxAssetImage{width:42px;height:42px}\n  .rhiUxAssetLive{min-width:64px}\n}\n\n/* Opt-in time-series presentation: preserve domain-owned data, periods and charts. */\n.rhiUxChartPanel{min-width:0;padding:12px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-lg);background:var(--rhi-color-surface)}\n.rhiUxChartHeader{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px}\n.rhiUxChartLegend{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;font-size:var(--rhi-font-small);color:var(--rhi-color-muted)}\n.rhiUxChartViewport{width:100%;min-width:0;overflow-x:auto}\n.rhiUxChartViewport svg,.rhiUxChartViewport canvas{display:block;max-width:100%}\n.rhiUxChartEmpty{padding:20px 12px;text-align:center;color:var(--rhi-color-muted);font-size:var(--rhi-font-small)}\n@media(max-width:760px){.rhiUxChartPanel{padding:9px}.rhiUxChartHeader{align-items:flex-start}}\n\n/* Compact household perspective: opt-in, preserves existing Premium shell and asset disclosures. */\n.rhiUxCompactDomainShell{display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:10px 12px;border-bottom:1px solid var(--rhi-color-line);background:var(--rhi-color-surface)}\n.rhiUxCompactIdentity{flex:1;min-width:0;font-size:20px;font-weight:var(--rhi-weight-strong)}\n.rhiUxCompactDomainTabs{display:flex;flex-wrap:wrap;gap:4px;background:var(--rhi-color-surface-soft);border-radius:8px;padding:3px}\n.rhiUxCompactDomainTabs .rhiUxDomainTab{min-height:36px;padding:6px 11px;white-space:normal}\n.rhiUxCompactDomainShell .rhiUxCompanyBrand{width:76px;min-width:0;padding:0;border:0}\n.rhiUxDomainDisclosure{padding:0;border:1px solid var(--rhi-color-line);border-radius:8px;background:var(--rhi-color-surface);overflow:hidden}\n.rhiUxDomainDisclosure>summary{display:flex;align-items:center;gap:10px;list-style:none;min-height:60px;padding:10px 12px;box-sizing:border-box;color:var(--rhi-color-text)}\n.rhiUxDomainDisclosure>summary::-webkit-details-marker{display:none}\n.rhiUxDomainDisclosure>summary>ha-icon{color:var(--rhi-color-muted);flex:0 0 24px;--mdc-icon-size:24px}\n.rhiUxDomainDisclosureIdentity{display:flex;flex:1;min-width:0;flex-direction:column;gap:3px;overflow-wrap:anywhere}\n.rhiUxDomainDisclosureIdentity>strong{font-size:14px;font-weight:var(--rhi-weight-strong)}\n.rhiUxDomainDisclosureIdentity>small{font-size:12px;color:var(--rhi-color-muted);font-weight:normal}\n.rhiUxDomainDisclosureValue{text-align:right;max-width:34%;font-size:12px;font-weight:var(--rhi-weight-strong);overflow-wrap:anywhere}\n.rhiUxDomainDisclosureValue[data-severity=\"warning\"]{color:#986100}.rhiUxDomainDisclosureValue[data-severity=\"error\"]{color:var(--rhi-color-error)}\n.rhiUxDomainDisclosure[open]>summary{background:var(--rhi-color-primary-soft)}.rhiUxDomainDisclosure[open]>summary>.rhiUxDomainDisclosureChevron{transform:rotate(90deg)}\n.rhiUxDomainDisclosure>div{padding:12px;border-top:1px solid var(--rhi-color-line);background:var(--rhi-color-surface-soft)}\n@media(max-width:520px){.rhiUxCompactDomainShell{gap:6px;padding:8px}.rhiUxCompactDomainShell .rhiUxCompanyBrand{display:none}.rhiUxDomainDisclosure>summary{gap:7px;padding:9px}.rhiUxDomainDisclosure>div{padding:8px}}\n";
const PLAN_MODULE_VERSION="0.1.14";
const PLAN_CSS=".plan-list{\n  display:grid;\n  gap:8px\n}\n.planning-kpis{\n  display:grid;\n  grid-template-columns:1.5fr repeat(3,minmax(0,1fr));\n  gap:0;\n  border:1px solid var(--rhi-color-line);\n  border-radius:12px;\n  background:var(--rhi-color-surface-soft);\n  padding:14px 8px;\n  align-items:stretch\n}\n.planning-kpis .rhiUxAssetFact{\n  border:0;\n  border-radius:0;\n  background:transparent;\n  padding:4px 12px\n}\n.planning-kpis .rhiUxAssetFact+.rhiUxAssetFact{\n  border-left:1px solid var(--rhi-color-line)\n}\n.planning-kpis b{\n  font-size:22px\n}\n.planning-kpis .planning-coming b{\n  font-size:15px;\n  overflow-wrap:anywhere\n}\n.planning-kpis .planning-attention b{\n  color:#986100\n}\n.planning-section-title{\n  display:flex;\n  align-items:center;\n  gap:10px;\n  margin:4px 0\n}\n.planning-section-title ha-icon{\n  color:var(--rhi-color-muted)\n}\n.planning-section-title h3{\n  margin:0;\n  font-size:16px\n}\n.planning-section-title small{\n  color:var(--rhi-color-muted)\n}\n.planning-card .rhiUxCompactIdentity{\n  display:flex;\n  align-items:center;\n  gap:10px\n}\n.planning-card .rhiUxCompactDomainTabs{\n  background:transparent\n}\n.planning-card .rhiUxDomainDisclosure>summary{\n  min-height:56px\n}\n.planning-card .rhiUxDomainDisclosure>summary>.rhiUxDomainDisclosureChevron{\n  order:-1;\n  flex-basis:18px;\n  --mdc-icon-size:18px\n}\n.planning-card .rhiUxDomainDisclosure>div{\n  padding:8px 12px\n}\n.planning-card .rhiUxContextControl{\n  border-radius:999px\n}\n.planning-card .rhiUxContextControls{\n  flex-wrap:wrap\n}\n.planning-card [data-plan-section]>h4{\n  font-size:11px;\n  color:var(--rhi-color-muted);\n  margin:6px 0 2px\n}\n.planning-card [data-plan-detail]{\n  display:grid;\n  grid-template-columns:minmax(0,1fr) auto;\n  align-items:start;\n  gap:8px;\n  padding:9px 0;\n  border-top:1px solid var(--rhi-color-line-soft)\n}\n.planning-card [data-plan-detail]>.rhiUxAssetDisclosure{\n  border:0;\n  padding:0;\n  min-width:0\n}\n.planning-card [data-plan-detail]>.rhiUxQuickActionBar{\n  padding:0;\n  border:0;\n  min-height:0;\n  background:transparent;\n  box-shadow:none\n}\n.planning-card [data-plan-detail]>.rhiUxQuickActionBar>small{\n  display:none\n}\n.planning-card [data-plan-detail] .rhiUxQuickAction{\n  background:var(--rhi-color-surface);\n  border:1px solid var(--rhi-color-line);\n  color:var(--rhi-color-text);\n  min-height:32px\n}\n.planning-card [data-plan-detail]>.rhiUxAssetDisclosure>summary{\n  display:grid;\n  grid-template-columns:minmax(0,1fr) auto;\n  gap:8px;\n  align-items:center;\n  list-style:none\n}\n.planning-card [data-plan-detail]>.rhiUxAssetDisclosure>summary::-webkit-details-marker{\n  display:none\n}\n.planning-plan-title{\n  display:flex;\n  align-items:center;\n  gap:8px;\n  min-width:0\n}\n.planning-plan-title ha-icon{\n  flex:0 0 20px;\n  --mdc-icon-size:20px;\n  color:var(--rhi-color-muted)\n}\n.planning-plan-title span{\n  min-width:0;\n  overflow-wrap:anywhere\n}\n.planning-plan-title small{\n  display:block;\n  color:var(--rhi-color-muted);\n  font-weight:normal\n}\n.planning-plan-meta{\n  display:flex;\n  align-items:center;\n  gap:10px;\n  flex-wrap:wrap;\n  justify-content:flex-end;\n  font-size:12px\n}\n.planning-plan-state{\n  padding:3px 8px;\n  border-radius:999px;\n  background:var(--rhi-color-surface-soft);\n  border:1px solid var(--rhi-color-line);\n  font-size:11px\n}\n.planning-plan-state[data-status=scheduled],.planning-plan-state[data-status=running]{\n  background:#e1f5e9;\n  color:#17663c;\n  border-color:transparent\n}\n.planning-plan-state[data-status=blocked],.planning-plan-state[data-status=unknown]{\n  color:#986100\n}\n.planning-card [data-plan-targets]{\n  display:grid;\n  grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));\n  gap:8px;\n  padding-top:8px\n}\n.planning-card [data-plan-targets] label{\n  display:flex;\n  gap:8px;\n  align-items:center;\n  overflow-wrap:anywhere\n}\n.planning-card [data-plan-targets] input[type=checkbox]{\n  accent-color:var(--rhi-color-primary);\n  width:18px;\n  height:18px;\n  flex-shrink:0\n}\n.planning-card [data-plan-schedules]>h4,.planning-card [data-plan-targets]>h4{\n  font-size:12px;\n  margin:5px 0;\n  grid-column:1/-1\n}\n.planning-card [data-native-admin] scheduler-card{\n  display:block;\n  min-width:0;\n  --ha-card-box-shadow:none\n}\n.planning-card [data-native-admin] p{\n  font-size:12px;\n  color:var(--rhi-color-muted);\n  margin:0 0 8px\n}\n.planning-card .rhiUxTechnicalFooter{\n  font-size:11px;\n  padding:8px\n}\n.planning-card [data-plan-targets] form label{\n  display:block\n}\n.planning-card [data-plan-targets] form input{\n  max-width:100%\n}\n@media(max-width:520px){\n  .planning-kpis{\n    grid-template-columns:1fr 1fr;\n    padding:6px\n  }\n  .planning-kpis .rhiUxAssetFact:nth-child(3){\n    border-left:0\n  }\n  .planning-kpis .rhiUxAssetFact{\n    padding:7px 9px\n  }\n  .planning-kpis b{\n    font-size:19px\n  }\n  .planning-card [data-plan-detail]>.rhiUxAssetDisclosure>summary{\n    grid-template-columns:1fr\n  }\n  .planning-plan-meta{\n    justify-content:flex-start\n  }\n  .planning-card [data-plan-detail]{\n    gap:4px\n  }\n  .planning-card .rhiUxContextBar{\n    overflow:visible\n  }\n  .planning-card .rhiUxContextControls{\n    flex:1;\n    flex-wrap:wrap\n  }\n  .planning-card .rhiUxCompactDomainShell{\n    flex-wrap:nowrap\n  }\n  .planning-card .rhiUxCompactIdentity{\n    font-size:16px;\n    gap:5px\n  }\n  .planning-card .rhiUxCompactDomainTabs{\n    flex-wrap:nowrap;\n    gap:0\n  }\n}\n.planning-card .rhiUxCompactDomainShell{\n  display:grid;\n  grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);\n  border-radius:12px 12px 0 0;\n  min-height:48px\n}\n.planning-card .rhiUxCompactDomainTabs{\n  justify-content:center\n}\n.planning-card .rhiUxCompactDomainShell:after{\n  content:\"\";\n  min-width:0\n}\n.planning-card .rhiUxDomainDisclosureValue{\n  max-width:42%\n}\n.planning-asset-heading{\n  margin:4px 0;\n  font-size:12px\n}\n.planning-card .rhiUxPageContent>.rhiUxState[data-state=attention]{\n  padding:8px 12px\n}\n.planning-card .rhiUxContextBar{\n  padding:0;\n  border:0;\n  box-shadow:none;\n  background:transparent\n}\n.planning-card [data-native-admin] scheduler-card{\n  --primary-color:var(--rhi-color-primary);\n  --accent-color:var(--rhi-color-primary)\n}\n@media(max-width:520px){\n  .planning-card .rhiUxCompactDomainShell{\n    grid-template-columns:minmax(0,1fr) auto\n  }\n  .planning-card .rhiUxCompactDomainShell:after{\n    display:none\n  }\n  .planning-card .rhiUxDomainDisclosureValue{\n    max-width:39%\n  }\n}\n.planning-card [data-plan-schedules]{\n  display:grid;\n  gap:0\n}\n.planning-card [data-plan-targets]{\n  border-top:1px solid var(--rhi-color-line-soft);\n  margin-top:8px\n}\n.planning-card [data-plan-targets]>[data-asset-set]{\n  min-width:0\n}\n.planning-card [data-plan-schedules]>[data-asset-set]{\n  min-width:0\n}\n.planning-card [data-plan-targets] label{\n  margin:0;\n  align-items:flex-start\n}\n.planning-card .rhiUxDomainDisclosureValue[data-severity=\"\"]{\n  background:var(--rhi-color-surface-soft);\n  border-radius:999px;\n  padding:5px 10px;\n  font-weight:600\n}\n.planning-card .rhiUxDomainDisclosureValue[data-severity=\"warning\"]{\n  line-height:1.25\n}\n.planning-card [data-plan-detail] .rhiUxQuickAction{\n  min-height:36px;\n  padding:0 10px\n}\n.planning-card [data-plan-detail] .rhiUxQuickActionBar{\n  margin:0\n}\n.planning-card [data-plan-detail]>.rhiUxAssetDisclosure>summary{\n  min-height:36px\n}\n.planning-card .rhiUxDomainDisclosureIdentity small{\n  overflow-wrap:anywhere\n}\n.planning-card .planning-plan-meta small{\n  color:var(--rhi-color-muted)\n}\n.planning-card [data-native-admin] p{\n  max-width:85ch\n}\n@media(max-width:520px){\n  .planning-card .rhiUxDomainDisclosureValue[data-severity=\"\"]{\n    padding:4px 7px\n  }\n  .planning-card [data-plan-detail] .rhiUxQuickAction{\n    padding:0 7px\n  }\n}\n.planning-card{\n  min-width:0;\n  overflow-wrap:anywhere\n}\n.planning-card .planning-kpis{\n  grid-template-columns:minmax(0,1.5fr) repeat(4,minmax(0,1fr));\n  min-width:0\n}\n.planning-card .planning-kpis .rhiUxAssetFact{\n  min-width:0\n}\n@media(max-width:700px){\n  .planning-card .planning-kpis{\n    grid-template-columns:repeat(3,minmax(0,1fr))\n  }\n  .planning-card .planning-kpis .rhiUxAssetFact:nth-child(4){\n    border-left:0\n  }\n}\n@media(max-width:520px){\n  .planning-card .planning-kpis{\n    grid-template-columns:repeat(2,minmax(0,1fr));\n    padding:6px\n  }\n  .planning-card .planning-kpis .rhiUxAssetFact:nth-child(4){\n    border-left:1px solid var(--rhi-color-line)\n  }\n  .planning-card .planning-kpis .rhiUxAssetFact:nth-child(2),.planning-card .planning-kpis .rhiUxAssetFact:nth-child(4){\n    border-left:0\n  }\n  .planning-card .planning-kpis .planning-coming{\n    grid-column:1/-1;\n    border-bottom:1px solid var(--rhi-color-line)\n  }\n  .planning-card .planning-kpis b{\n    font-size:18px\n  }\n}\n.planning-card [data-target-catalog]{\n  display:flex;\n  align-items:center;\n  flex-wrap:wrap;\n  gap:12px;\n  margin:8px 0\n}\n.planning-card [data-target-catalog] button{\n  min-height:40px;\n  padding:7px 13px;\n  border:1px solid var(--rhi-color-line);\n  border-radius:8px;\n  background:var(--rhi-color-surface);\n  color:var(--rhi-color-text);\n  cursor:pointer\n}\n.planning-card [data-target-catalog] small{\n  color:var(--rhi-color-muted)\n}\n.planning-card [data-target-search-label]{\n  display:block;\n  margin:8px 0\n}\n.planning-card [data-target-search]{\n  box-sizing:border-box;\n  display:block;\n  width:min(100%,480px);\n  min-height:40px;\n  padding:8px 10px;\n  border:1px solid var(--rhi-color-line);\n  border-radius:8px;\n  background:var(--rhi-color-surface);\n  color:var(--rhi-color-text)\n}\n.planning-card [data-target-row][hidden]{\n  display:none!important\n}\n/* A Planning card can be 390px wide inside a desktop domain grid; use its actual\n   width rather than the viewport to preserve the plan title and immediate actions. */\n.planning-card{\n  container-type:inline-size\n}\n@container (max-width:540px){\n  .planning-card [data-plan-detail]{\n    grid-template-columns:minmax(0,1fr);\n    gap:6px\n  }\n  .planning-card [data-plan-detail]>.rhiUxQuickActionBar{\n    display:flex;\n    flex-wrap:wrap;\n    justify-content:flex-start;\n    width:100%;\n    max-width:100%;\n    min-width:0\n  }\n  .planning-card [data-plan-detail]>.rhiUxAssetDisclosure{\n    width:100%;\n    min-width:0\n  }\n  .planning-card [data-plan-detail]>.rhiUxAssetDisclosure>summary{\n    grid-template-columns:minmax(0,1fr);\n    gap:4px\n  }\n  .planning-card .planning-plan-title{\n    min-width:0;\n    overflow-wrap:normal\n  }\n  .planning-card .planning-plan-meta{\n    justify-content:flex-start\n  }\n}\n.planning-card .planning-target-note{\n  font-size:12px;\n  color:var(--rhi-color-muted);\n  margin:5px 0 9px;\n  line-height:1.4\n}\n.planning-card .planning-kpis .rhiUxAssetFact>span{\n  white-space:normal;\n  overflow:visible;\n  text-overflow:clip;\n  overflow-wrap:break-word;\n  line-height:1.25\n}\n";
// Domain composition. Native Scheduler and owning domain remain authoritative.
const PLAN_COPY={
  "en": {
    "planning": "Planning",
    "overview": "Overview",
    "upcoming": "Upcoming",
    "other": "Other plans",
    "refresh": "Refresh",
    "incomplete": "Planning information is incomplete.",
    "disabled": "Planning card unavailable. Enable the integration option and refresh.",
    "denied": "Sign in to view planning.",
    "unavailable": "Planning unavailable.",
    "loading": "Loading…",
    "empty": "No plans",
    "scheduled": "Scheduled",
    "running": "Running",
    "paused": "Paused",
    "completed": "Completed",
    "blocked": "Blocked",
    "unknown": "Unknown",
    "confirmed": "Confirmed",
    "estimated": "Estimated",
    "partial": "Partial",
    "settings": "Settings",
    "enable": "Enable schedule",
    "pause": "Pause schedule",
    "confirm": "Confirm",
    "cancel": "Cancel",
    "saved": "Saved and verified",
    "failed": "Change not verified; refresh before retrying",
    "actions": "Actions",
    "weekdays": "Days",
    "timeslots": "Times",
    "targets": "Devices",
    "deadline": "Deadline",
    "end": "End",
    "daily": "Every day",
    "workday": "Workdays",
    "weekend": "Weekend",
    "mon": "Monday",
    "tue": "Tuesday",
    "wed": "Wednesday",
    "thu": "Thursday",
    "fri": "Friday",
    "sat": "Saturday",
    "sun": "Sunday",
    "detailsUnknown": "Native schedule details unavailable",
    "authoring": "Planning settings",
    "targetsTitle": "Approved schedule targets",
    "targetNote": "Approve targets for guarded RHI schedule actions. Removing approval does not stop existing native schedules.",
    "schedulerMissing": "Install the Scheduler integration to manage schedules.",
    "approve": "Allow scheduling",
    "turn_on": "Turn on",
    "press": "Press",
    "turn_off": "Turn off",
    "open_cover": "Open",
    "close_cover": "Close",
    "stop_cover": "Stop",
    "targetUnavailable": "Unavailable device",
    "today": "Today",
    "tomorrow": "Tomorrow",
    "later": "Later",
    "unassigned": "Unassigned",
    "assignContext": "Approve for this domain",
    "input_boolean": "Helpers",
    "light": "Lights",
    "switch": "Switches",
    "cover": "Shading",
    "readOnlyTarget": "Read only",
    "associateReadOnly": "Associate existing schedule (read only)",
    "associateNote": "Associate an asset without allowing control or new schedules.",
    "semanticOwner": "Domain",
    "semanticAsset": "Asset ID",
    "emptyIncomplete": "No verified plans to show",
    "ownerNavigation": "Open owning asset",
    "nativeContext": "Use native household administration to create, edit or delete schedules. Contextual RHI controls remain restricted to their exact approved scope.",
    "allPlans": "All",
    "householdSettings": "Household settings",
    "domainSettings": "Domain settings",
    "schedules": "Schedules",
    "comingUp": "Coming up",
    "otherPlans": "Other plans",
    "versionMismatch": "Module/backend version mismatch",
    "attention": "Needs attention",
    "unavailablePlan": "Unavailable",
    "nativeAdmin": "Native schedule administration",
    "nativeAdminNote": "Manage all native schedules using the installed Scheduler card and its native permissions. This is household administration, not a domain-scoped RHI action. Do not rename schedules in this TEST: the current Scheduler version can remove the live schedule until Home Assistant restarts.",
    "nativeCardMissing": "Scheduler card resource unavailable. Load the existing native Scheduler card, then reopen.",
    "plansCount": "plans",
    "onePlan": "plan",
    "next": "Next",
    "targetApprovals": "Target approvals",
    "assetPlans": "Asset plans",
    "ownerManaged": "Owner-managed",
    "householdHint": "Global planning configuration",
    "domainHint": "Schedules and approved targets",
    "nativeShort": "Manage existing schedules and create new schedules",
    "todayPlans": "Today",
    "tomorrowPlans": "Tomorrow",
    "overdueDeadline": "Overdue deadline",
    "outlook": "Outlook",
    "nextCharge": "Next charging window",
    "lastCharge": "Last planned charging window",
    "sourceUnavailable": "Unavailable or invalid planning source",
    "bindTarget": "Assign to domain and asset",
    "bindNote": "Use the existing owner’s exact asset ID. This authorizes scheduling; it does not start or change a schedule.",
    "firstActions": "First action per time slot",
    "nativeManage": "Manage in native Scheduler",
    "nativeScopeNote": "No approved native scheduling target is available for this context.",
    "nativeScoped": "Schedules for selected devices",
    "nativeScopedNote": "Use the installed native Scheduler for approved targets. Its device filter is not an authorization boundary: administrators must verify the complete schedule before editing. Do not rename schedules with the current Scheduler version.",
    "nativeGroup": "Device action type",
    "elapsedStart": "Past scheduled start",
    "knownPlans": "Known plans",
    "knownAttention": "Known attention items",
    "sourceCount": "Unavailable owners",
    "heroDescription": "See what is coming up, review existing plans and manage approved schedules.",
    "heroAlt": "Family reviewing the day's plans in a bright home kitchen",
    "staleRefresh": "Refresh this browser tab before changing any schedules.",
    "configureTargets": "Manage device approvals",
    "collapseTargets": "Hide device approvals",
    "searchTargets": "Search exact devices, owners or assets",
    "upcomingHeroDescription": "Review upcoming plans by day and source.",
    "otherHeroDescription": "Review paused, completed and unresolved plans.",
    "settingsHeroDescription": "Review native schedules and approved device targets.",
    "upcomingHeroAlt": "Parent helping a child prepare to leave for school",
    "otherHeroAlt": "A quiet evening at home with a planner near the fireplace",
    "settingsHeroAlt": "Calendar tablet in a cozy home workspace",
    "editTarget": "Edit target",
    "targetRelationship": "Relationship",
    "saveTarget": "Save",
    "existingTargets": "Existing targets",
    "catalogLoading": "Loading device approvals",
    "catalogUnavailable": "Device approvals unavailable",
    "moreTargets": "more targets",
    "readTimeout": "Read took too long. Refresh to try again.",
    "nativeRecordUnavailable": "This schedule no longer has one matching approved native editor group. Review its current devices and permissions before opening native management."
  },
  "nl": {
    "planning": "Planning",
    "overview": "Overzicht",
    "upcoming": "Gepland",
    "other": "Andere plannen",
    "refresh": "Vernieuwen",
    "incomplete": "De planninginformatie is onvolledig.",
    "disabled": "Planningkaart niet beschikbaar. Schakel de integratieoptie in en vernieuw.",
    "denied": "Meld je aan om de planning te bekijken.",
    "unavailable": "Planning niet beschikbaar.",
    "loading": "Laden…",
    "empty": "Geen plannen",
    "scheduled": "Gepland",
    "running": "Actief",
    "paused": "Gepauzeerd",
    "completed": "Voltooid",
    "blocked": "Geblokkeerd",
    "unknown": "Onbekend",
    "confirmed": "Bevestigd",
    "estimated": "Geschat",
    "partial": "Gedeeltelijk",
    "settings": "Instellingen",
    "enable": "Planning activeren",
    "pause": "Planning pauzeren",
    "confirm": "Bevestigen",
    "cancel": "Annuleren",
    "saved": "Opgeslagen en geverifieerd",
    "failed": "Wijziging niet bevestigd; vernieuw vóór een nieuwe poging",
    "actions": "Acties",
    "weekdays": "Dagen",
    "timeslots": "Tijdstippen",
    "targets": "Toestellen",
    "deadline": "Deadline",
    "end": "Einde",
    "daily": "Elke dag",
    "workday": "Werkdagen",
    "weekend": "Weekend",
    "mon": "Maandag",
    "tue": "Dinsdag",
    "wed": "Woensdag",
    "thu": "Donderdag",
    "fri": "Vrijdag",
    "sat": "Zaterdag",
    "sun": "Zondag",
    "detailsUnknown": "Native planningsdetails niet beschikbaar",
    "authoring": "Planninginstellingen",
    "targetsTitle": "Goedgekeurde planningstoestellen",
    "targetNote": "Keur toestellen goed voor gecontroleerde RHI-planningsacties. Intrekken stopt geen bestaande native planningen.",
    "schedulerMissing": "Installeer de Scheduler-integratie om planningen te beheren.",
    "approve": "Planning toestaan",
    "turn_on": "Inschakelen",
    "press": "Indrukken",
    "turn_off": "Uitschakelen",
    "open_cover": "Openen",
    "close_cover": "Sluiten",
    "stop_cover": "Stop",
    "targetUnavailable": "Toestel niet beschikbaar",
    "today": "Vandaag",
    "tomorrow": "Morgen",
    "later": "Later",
    "unassigned": "Niet toegewezen",
    "assignContext": "Goedkeuren voor dit domein",
    "input_boolean": "Helpers",
    "light": "Verlichting",
    "switch": "Schakelaars",
    "cover": "Zonwering",
    "readOnlyTarget": "Alleen lezen",
    "associateReadOnly": "Koppel bestaande planning (alleen lezen)",
    "associateNote": "Verbind met een asset zonder bediening of nieuwe planning toe te staan.",
    "semanticOwner": "Domein",
    "semanticAsset": "Asset-ID",
    "emptyIncomplete": "Geen bevestigde planningen om te tonen",
    "ownerNavigation": "Open eigenaarstoestel",
    "nativeContext": "Gebruik native woningbeheer om planningen aan te maken, wijzigen of verwijderen. Contextuele RHI-bediening blijft beperkt tot de exact goedgekeurde scope.",
    "allPlans": "Alles",
    "householdSettings": "Woninginstellingen",
    "domainSettings": "Domeininstellingen",
    "schedules": "Schema's",
    "comingUp": "Binnenkort",
    "otherPlans": "Overige planningen",
    "versionMismatch": "Module/backendversie verschilt",
    "attention": "Vereist aandacht",
    "unavailablePlan": "Niet beschikbaar",
    "nativeAdmin": "Native planningsbeheer",
    "nativeAdminNote": "Beheer alle native planningen met de geïnstalleerde Scheduler-kaart en de native rechten. Dit is woningbeheer, geen domeingebonden RHI-actie. Hernoem geen planningen in deze TEST: de huidige Scheduler-versie kan de actieve planning laten verdwijnen tot Home Assistant opnieuw opstart.",
    "nativeCardMissing": "Scheduler-kaart niet beschikbaar. Laad de bestaande native Scheduler-kaart en open opnieuw.",
    "plansCount": "planningen",
    "onePlan": "planning",
    "next": "Volgende",
    "targetApprovals": "Toestemmingen",
    "assetPlans": "Assetplanningen",
    "ownerManaged": "Beheer door eigenaar",
    "householdHint": "Algemene planningconfiguratie",
    "domainHint": "Planningen en goedgekeurde toestellen",
    "nativeShort": "Bestaande en nieuwe planningen beheren",
    "todayPlans": "Vandaag",
    "tomorrowPlans": "Morgen",
    "overdueDeadline": "Overschreden deadline",
    "outlook": "Vooruitzicht",
    "nextCharge": "Volgend laadvenster",
    "lastCharge": "Laatste geplande laadvenster",
    "sourceUnavailable": "Onbeschikbare of ongeldige planningsbron",
    "bindTarget": "Toewijzen aan domein en asset",
    "bindNote": "Gebruik de exacte asset-ID van de eigenaar. Dit staat planning toe; het start of wijzigt geen planning.",
    "firstActions": "Eerste actie per tijdslot",
    "nativeManage": "Beheren in native Scheduler",
    "nativeScopeNote": "Geen goedgekeurd native planningstarget beschikbaar voor deze context.",
    "nativeScoped": "Schema's voor geselecteerde toestellen",
    "nativeScopedNote": "Gebruik de bestaande native Scheduler voor goedgekeurde targets. De toestelfilter is geen rechtencontrole: beheerders moeten het volledige schema controleren voordat ze wijzigen. Hernoem geen schema's met deze Scheduler-versie.",
    "nativeGroup": "Type toestelactie",
    "elapsedStart": "Verstreken geplande start",
    "knownPlans": "Bekende planningen",
    "knownAttention": "Bekende aandachtspunten",
    "sourceCount": "Onbeschikbare domeinen",
    "heroDescription": "Bekijk wat eraan komt, controleer bestaande planningen en beheer goedgekeurde schema's.",
    "heroAlt": "Gezin bekijkt de dagplanning in een lichte woonkeuken",
    "staleRefresh": "Vernieuw dit browsertabblad voordat je planningen wijzigt.",
    "configureTargets": "Toestemming voor toestellen beheren",
    "collapseTargets": "Toestemmingen verbergen",
    "searchTargets": "Zoek toestellen, domeinen of assets",
    "upcomingHeroDescription": "Bekijk geplande activiteiten per dag en bron.",
    "otherHeroDescription": "Bekijk gepauzeerde, afgeronde en onzekere planningen.",
    "settingsHeroDescription": "Bekijk native schema's en goedgekeurde toesteltoestemmingen.",
    "upcomingHeroAlt": "Ouder helpt een kind zich klaar te maken voor school",
    "otherHeroAlt": "Rustige avond thuis met een planner bij de haard",
    "settingsHeroAlt": "Kalendertablet in een gezellige thuiswerkplek",
    "editTarget": "Toestel bewerken",
    "targetRelationship": "Relatie",
    "saveTarget": "Opslaan",
    "existingTargets": "Bestaande doelen",
    "catalogLoading": "Apparaatgoedkeuringen laden",
    "catalogUnavailable": "Apparaatgoedkeuringen niet beschikbaar",
    "moreTargets": "meer doelen",
    "readTimeout": "Lezen duurt te lang. Vernieuw om opnieuw te proberen.",
    "nativeRecordUnavailable": "Deze planning heeft niet langer één passende goedgekeurde native editorgroep. Controleer de huidige toestellen en rechten vóór je native beheer opent."
  },
  "fr": {
    "planning": "Planning",
    "overview": "Aperçu",
    "upcoming": "À venir",
    "other": "Autres plans",
    "refresh": "Actualiser",
    "incomplete": "Les informations de planification sont incomplètes.",
    "disabled": "Carte indisponible. Activez l’option de l’intégration et actualisez.",
    "denied": "Connectez-vous pour consulter le planning.",
    "unavailable": "Planning indisponible.",
    "loading": "Chargement…",
    "empty": "Aucun plan",
    "scheduled": "Planifié",
    "running": "En cours",
    "paused": "En pause",
    "completed": "Terminé",
    "blocked": "Bloqué",
    "unknown": "Inconnu",
    "confirmed": "Confirmé",
    "estimated": "Estimé",
    "partial": "Partiel",
    "settings": "Paramètres",
    "enable": "Activer le planning",
    "pause": "Suspendre le planning",
    "confirm": "Confirmer",
    "cancel": "Annuler",
    "saved": "Enregistré et vérifié",
    "failed": "Modification non confirmée ; actualisez avant de réessayer",
    "actions": "Actions",
    "weekdays": "Jours",
    "timeslots": "Horaires",
    "targets": "Appareils",
    "deadline": "Échéance",
    "end": "Fin",
    "daily": "Tous les jours",
    "workday": "Jours ouvrés",
    "weekend": "Week-end",
    "mon": "Lundi",
    "tue": "Mardi",
    "wed": "Mercredi",
    "thu": "Jeudi",
    "fri": "Vendredi",
    "sat": "Samedi",
    "sun": "Dimanche",
    "detailsUnknown": "Détails de la programmation indisponibles",
    "authoring": "Paramètres de planification",
    "targetsTitle": "Appareils autorisés",
    "targetNote": "Autorisez les équipements pour les actions RHI contrôlées. Révoquer une autorisation n’arrête pas les plannings natifs existants.",
    "schedulerMissing": "Installez l’intégration Scheduler pour gérer les plannings.",
    "approve": "Autoriser la planification",
    "turn_on": "Activer",
    "press": "Appuyer",
    "turn_off": "Désactiver",
    "open_cover": "Ouvrir",
    "close_cover": "Fermer",
    "stop_cover": "Arrêter",
    "targetUnavailable": "Appareil indisponible",
    "today": "Aujourd’hui",
    "tomorrow": "Demain",
    "later": "Plus tard",
    "unassigned": "Non attribué",
    "assignContext": "Autoriser pour ce domaine",
    "input_boolean": "Assistants",
    "light": "Éclairage",
    "switch": "Interrupteurs",
    "cover": "Stores",
    "readOnlyTarget": "Lecture seule",
    "associateReadOnly": "Associer un planning existant (lecture seule)",
    "associateNote": "Associer à un équipement sans autoriser de commande ni de nouveau planning.",
    "semanticOwner": "Domaine",
    "semanticAsset": "ID équipement",
    "emptyIncomplete": "Aucun planning vérifié à afficher",
    "ownerNavigation": "Ouvrir l’équipement propriétaire",
    "nativeContext": "Utilisez l’administration native du foyer pour créer, modifier ou supprimer des plannings. Les commandes RHI contextuelles restent limitées à leur périmètre autorisé.",
    "allPlans": "Tous",
    "householdSettings": "Paramètres du foyer",
    "domainSettings": "Paramètres par domaine",
    "schedules": "Programmes",
    "comingUp": "À venir",
    "otherPlans": "Autres activités",
    "versionMismatch": "Versions module/backend différentes",
    "attention": "Attention requise",
    "unavailablePlan": "Indisponible",
    "nativeAdmin": "Administration native des plannings",
    "nativeAdminNote": "Gérez tous les plannings natifs via la carte Scheduler installée et ses permissions natives. Il s’agit de l’administration du foyer, pas d’une action RHI limitée à un domaine. Ne renommez pas les plannings dans cette TEST : la version actuelle de Scheduler peut faire disparaître le planning actif jusqu’au redémarrage de Home Assistant.",
    "nativeCardMissing": "Carte Scheduler indisponible. Chargez la carte native existante, puis rouvrez.",
    "plansCount": "plans",
    "onePlan": "plan",
    "next": "Suivant",
    "targetApprovals": "Autorisations",
    "assetPlans": "Plans des équipements",
    "ownerManaged": "Géré par le propriétaire",
    "householdHint": "Configuration globale du planning",
    "domainHint": "Plans et équipements autorisés",
    "nativeShort": "Gérer les plannings existants et nouveaux",
    "todayPlans": "Aujourd’hui",
    "tomorrowPlans": "Demain",
    "overdueDeadline": "Échéance dépassée",
    "outlook": "Prévision",
    "nextCharge": "Prochaine plage de recharge",
    "lastCharge": "Dernière plage de recharge prévue",
    "sourceUnavailable": "Source de planification indisponible ou invalide",
    "bindTarget": "Attribuer au domaine et à l’actif",
    "bindNote": "Utilisez l’identifiant exact de l’actif du propriétaire. Cela autorise la planification sans démarrer ni modifier de programme.",
    "firstActions": "Première action par créneau",
    "nativeManage": "Gérer dans Scheduler natif",
    "nativeScopeNote": "Aucune cible native approuvée pour ce contexte.",
    "nativeScoped": "Plannings des appareils sélectionnés",
    "nativeScopedNote": "Utilisez Scheduler natif pour les cibles approuvées. Son filtre n’est pas une permission : les administrateurs doivent vérifier le programme entier avant modification. Ne renommez pas les programmes avec cette version de Scheduler.",
    "nativeGroup": "Type d’action",
    "elapsedStart": "Début planifié dépassé",
    "knownPlans": "Plans connus",
    "knownAttention": "Points d’attention connus",
    "sourceCount": "Domaines indisponibles",
    "heroDescription": "Consultez les activités à venir, les plans existants et les programmes autorisés.",
    "heroAlt": "Une famille consulte le programme de la journée dans la cuisine",
    "staleRefresh": "Actualisez cet onglet avant de modifier les programmes.",
    "configureTargets": "Gérer les autorisations",
    "collapseTargets": "Masquer les autorisations",
    "searchTargets": "Rechercher des appareils, domaines ou équipements",
    "upcomingHeroDescription": "Consultez les plans à venir par jour et par source.",
    "otherHeroDescription": "Consultez les plans en pause, terminés ou incertains.",
    "settingsHeroDescription": "Consultez les programmations natives et les appareils autorisés.",
    "upcomingHeroAlt": "Un parent aide son enfant à se préparer pour l’école",
    "otherHeroAlt": "Une soirée calme à la maison avec un agenda près du foyer",
    "settingsHeroAlt": "Tablette avec calendrier dans un espace de travail à domicile",
    "editTarget": "Modifier l'appareil",
    "targetRelationship": "Relation",
    "saveTarget": "Enregistrer",
    "existingTargets": "Cibles existantes",
    "catalogLoading": "Chargement des autorisations",
    "catalogUnavailable": "Autorisations indisponibles",
    "moreTargets": "autres cibles",
    "readTimeout": "La lecture prend trop de temps. Actualisez pour réessayer.",
    "nativeRecordUnavailable": "Ce planning ne dispose plus d’un groupe d’édition natif approuvé correspondant. Vérifiez les appareils et les autorisations avant d’ouvrir la gestion native."
  }
};
const PLAN_URL=import.meta.url;
// Original, bundled decorative artwork. Native Scheduler data is never inferred from it.
// Domain styles are maintained in planning-card.css and bundled at build time.
class PlanningOverviewCard extends HTMLElement{
 static getStubConfig(){return {type:"custom:rhi-planning-overview-card"};}
 constructor() {
  super();
  this.attachShadow({mode: "open"});
  this.seq = 0;
  this.started = false;
  this.data = null;
  this.busy = false;
  this.page = "overview";
  this.nativeEditorGroup = 0;
  this.showTargetCatalog = false;
  this.targetQuery = "";
 }
 setConfig(config) {
  this.nativeNavigationNotice = false;
  this.clearNativeAdmin();
  this.nativeEditorGroup = 0;
  this.config = config || {};
  this.openPlanDetails = new Set();
  this.openTargetGroups = new Set();
  this.openDomains = new Set();
  this.openAssetGroups = new Set();
  this.showTargetCatalog = false;
  this.targetQuery = "";
  this.targetEdit = null;
  this.horizon = null;
  this.page = "overview";
  this.data = null;
  this.authoring = null;
  this.pending = null;
  this.busy = false;
  this.feedback = null;
  this.watchEntity = null;
  this.seq++;
  this.started = false;
  this.start();
 }
 set hass(hass) {
  const changed = this.h?.user?.id !== hass?.user?.id ||
    this.h?.user?.is_admin !== hass?.user?.is_admin;
  const prior = this.h?.states?.[this.watchEntity]?.last_updated;
  this.h = hass;
  if (changed) {
    this.nativeNavigationNotice = false;
    this.clearNativeAdmin();
    this.seq++;
    this.started = false;
    this.data = null;
    this.busy = false;
    this.pending = null;
    this.feedback = null;
    this.authoring = null;
    this.targetEdit = null;
    this.openTargetGroups = new Set();
    this.openDomains = new Set();
    this.openAssetGroups = new Set();
    this.watchEntity = null;
    if (!this.canAuthor()) this.page = "overview";
    this.start();
    return;
  }
  if (this.nativeAdminCard && this.nativeEditorAllowed()) this.nativeAdminCard.hass = hass;
  if (this.started && this.isConnected && this.watchEntity && !this.busy && !this.pending &&
      prior !== hass?.states?.[this.watchEntity]?.last_updated) {
    if (this.page === "authoring" && this.hasOpenBinding()) this.sourceRefreshDeferred = true;
    else void this.refresh(true);
  } else {
    this.start();
  }
 }
 connectedCallback(){this.start();}
 disconnectedCallback() {
  this.clearNativeAdmin();
  this.seq++;
  this.started = false;
  this.data = null;
  this.pending = null;
  this.authoring = null;
  this.targetEdit = null;
  this.busy = false;
  this.watchEntity = null;
 }
 getCardSize(){return 5;}
 start(){if(this.isConnected&&this.config&&this.h&&!this.started){this.started=true;void this.refresh();}}
 locale(){return this.h?.locale?.language||"en";}
 formatSiteDateTime(value){const zone=this.h?.config?.time_zone;if(!zone)return rhiUxFormatDateTime(value,{locale:this.locale()});if(value===undefined||value===null||value==="")return "—";const date=new Date(value);if(!Number.isFinite(date.valueOf()))return "—";try{return new Intl.DateTimeFormat(this.locale(),{dateStyle:"medium",timeStyle:"short",timeZone:zone}).format(date);}catch{return "—";}}
 t(key){return rhiUxTranslate(PLAN_COPY,key,{locale:this.locale(),fallback:PLAN_COPY.en[key]||PLAN_COPY.en.unknown});}
 async api(service, data = {}) {
  const result = await this.h.callWS({
    type: "call_service", domain: "rhi_planning", service,
    service_data: data, return_response: true,
  });
  return result.response;
 }
 readDeadline(request) {
  if (typeof globalThis.setTimeout !== "function") return request;
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = globalThis.setTimeout(() => reject(Error("read_timeout")), 30000);
  });
  return Promise.race([request, timeout]).finally(() => globalThis.clearTimeout?.(timer));
 }
 async available(seq) {
  const result = await this.readDeadline(fetch(PLAN_URL, {
    method: "HEAD", cache: "no-store", credentials: "same-origin",
  }));
  if (seq !== this.seq) return false;
  this.backendVersion = result.headers?.get?.("X-RHI-Version") || "";
  if (this.backendVersion && this.backendVersion !== PLAN_MODULE_VERSION) {
    this.clearNativeAdmin();
    this.pending = null;
    this.targetEdit = null;
  }
  if (!result.ok) throw Error("disabled");
  return true;
 }
 async read(seq, {forRefresh = false, onOverview} = {}) {
  if (!await this.available(seq)) return null;
  const scope = {};
  if (this.config?.asset_ids !== undefined) scope.asset_ids = this.config.asset_ids;
  if (this.config?.owner !== undefined) scope.owner = this.config.owner;
  if (this.page !== "authoring") {
    const data = await this.readDeadline(this.api("get_overview", scope));
    return seq === this.seq ? data : null;
  }
  const reduced = forRefresh && this.nativeAdminAllowed() && !this.showTargetCatalog;
  const catalog = this.readDeadline(this.api("get_authoring", {
    ...scope, ...(reduced ? {include_candidates: false} : {}),
  })).then(value => ({value}), error => ({error}));
  const overview = await this.readDeadline(this.api("get_overview", scope));
  if (seq !== this.seq) return null;
  onOverview?.(overview);
  const result = await catalog;
  if (seq !== this.seq) return null;
  if (result.error) return {targets: [], overview, catalogError: true};
  return {...result.value, targets: result.value.targets || [], overview};
 }
 hasOpenBinding(){return !!this.targetEdit;}
 setAuthoring(data) {
  const previous = this.nativeEditorGroups();
  const selected = previous[this.nativeEditorGroup];
  this.authoring = data;
  this.data = data.overview;
  const current = this.nativeEditorGroups();
  const index = selected
    ? current.findIndex(group => group.owner === selected.owner && group.domain === selected.domain)
    : -1;
  this.nativeEditorGroup = index < 0 ? 0 : index;
  // Preserve the connected native card for unrelated group changes. Its
  // selector is refreshed by replaceMarkup; a changed selected group is stale.
  if (!this.nativeAdminAllowed() && selected &&
      (index < 0 || JSON.stringify(selected.config) !== JSON.stringify(current[index].config))) {
    this.clearNativeAdmin();
  }
  if (!data.scheduler_available) this.clearNativeAdmin();
 }
 async refresh(quiet = false) {
  // Preserve a resident's current edit and coalesce concurrent invalidations.
  if (quiet && (this.hasOpenBinding() || this.pending || this.busy)) {
    this.sourceRefreshDeferred = true;
    return;
  }
  if (quiet && this.readingSeq === this.seq) {
    this.queuedQuiet = true;
    return;
  }
  this.targetEdit = null;
  this.sourceRefreshDeferred = false;
  if (this.page === "authoring" && this.nativeAdminFold?.open && this.authoring && this.nativeEditorAllowed()) {
    quiet = true;
  }
  const seq = ++this.seq;
  this.queuedQuiet = false;
  if (!quiet) {
    this.data = null;
    this.pending = null;
    this.authoring = null;
  }
  if (!this.h?.user?.id) {
    this.data = null;
    this.authoring = null;
    this.render("denied");
    return;
  }
  if (this.page === "authoring" && !this.canAuthor()) this.page = "overview";
  this.readingSeq = seq;
  if (!quiet || !this.data) this.render("loading");
  try {
    const data = await this.read(seq, {
      forRefresh: true,
      onOverview: overview => {
        if (seq !== this.seq || this.page !== "authoring") return;
        this.authoring = {
          ...(this.authoring || {targets: []}), overview, catalogPending: true, catalogError: false,
        };
        this.data = overview;
        this.watchEntity = overview.status_entity_id || null;
        this.render();
      },
    });
    if (data && seq === this.seq) {
      if (this.page === "authoring") this.setAuthoring(data);
      else this.data = data;
      this.watchEntity = this.data?.status_entity_id || null;
      this.render();
    }
  } catch (error) {
    if (seq === this.seq) {
      this.data = null;
      this.authoring = null;
      if (error.message === "read_timeout") this.queuedQuiet = false;
      this.render(error.message === "disabled" ? "disabled" :
        error.message === "read_timeout" ? "readTimeout" : "unavailable");
    }
  } finally {
    if (this.readingSeq === seq) {
      this.readingSeq = null;
      const queued = this.queuedQuiet;
      this.queuedQuiet = false;
      if (seq === this.seq && queued && this.isConnected && this.h?.user?.id &&
          !this.busy && !this.pending && !this.hasOpenBinding()) void this.refresh(true);
    }
  }
 }
 facts(row) {
  const t = key => this.t(key);
  const facts = [{label: t(row.status), value: t(row.quality)}];
  if (row.end_at) facts.push({label: t("end"), value: this.formatSiteDateTime(row.end_at)});
  if (row.deadline) facts.push({label: t("deadline"), value: this.formatSiteDateTime(row.deadline)});
  for (const [key, label] of [
    ["outlook", "outlook"], ["next_charge", "nextCharge"], ["last_planned_charge", "lastCharge"],
  ]) {
    if (typeof row[key] === "string" && row[key]) facts.push({label: t(label), value: row[key]});
  }
  if (row.identity_namespace === "ha_scheduler") {
    const detail = row.native_details;
    if (detail) {
      facts.push(
        {label: t("weekdays"), value: detail.weekdays.map(t).join(", ")},
        {label: t("timeslots"), value: detail.timeslots.join(" · ")},
        {label: t("targets"), value: detail.targets.map(x => x || t("unknown")).join(" · ") || "—"},
      );
      if (Array.isArray(detail.first_actions) && detail.first_actions.length === detail.timeslots.length) {
        facts.push({
          label: t("firstActions"),
          value: detail.first_actions.map((action, i) =>
            detail.timeslots[i] + " · " + this.nativeActionLabel(action)).join(" / "),
        });
      }
    } else {
      facts.push({label: t("weekdays"), value: t("detailsUnknown")});
    }
  }
  return facts;
 }
 nativeActionLabel(service) {
  if (typeof service !== "string") return "";
  const action = service.split(".").at(-1);
  return ["turn_on", "turn_off", "open_cover", "close_cover", "stop_cover", "press"].includes(action)
    ? this.t(action) : service;
 }
 ownerRoute(row) {
  if(!row||!["owner","read_only","native"].includes(row.management)||row.owner==="unassigned")return "";
  const assets=row.management==="native"?(row.identity_namespace==="ha_scheduler"?row.navigation_asset_ids:null):row.asset_ids;
  if(!Array.isArray(assets))return "";
  const selected=this.config?.asset_ids;
  const id=assets.length===1?assets[0]:Array.isArray(selected)&&selected.length===1&&assets.includes(selected[0])?selected[0]:null;
  if(!id)return "";
  const path=rhiUxResolveDomainAssetNavigation(row.owner,id);
  return typeof path==="string"&&/^\/(?![\/])/.test(path)&&!/[\\\u0000-\u001f\u007f]/.test(path)?path:"";
 }
 rowActions(row,group,index) {
  const actions=[];
  if(row.can_set_enabled&&this.canAuthor())actions.push({
    label:this.t(row.enabled?"pause":"enable"),icon:row.enabled?"mdi:pause":"mdi:play",target:group+":"+index,enabled:!this.busy
  });
  if(this.ownerRoute(row))actions.push({
    label:this.t("ownerNavigation"),target:"owner:"+group+":"+index,enabled:!this.busy
  });
  if(this.page!=="authoring"&&this.canAuthor()&&row.identity_namespace==="ha_scheduler"&&row.management==="native"&&(this.nativeAdminAllowed()||(this.canReviewNativeRecord(row)&&row.owner===this.config?.owner)))actions.push({
    label:this.t("nativeManage"),target:this.nativeAdminAllowed()?"native-admin":"native-record:"+group+":"+index,enabled:!this.busy
  });
  return rhiUxQuickActionBar({
    label:this.t("actions"),actions
  });
 }
 canAuthor() {
  const owner = this.config?.owner;
  const assets = this.config?.asset_ids;
  const household = owner === undefined && assets === undefined;
  const scoped = typeof owner === "string" && owner.trim() && owner !== "unassigned" &&
    Array.isArray(assets) && assets.length > 0 &&
    assets.every(asset => typeof asset === "string" && asset.trim()) &&
    new Set(assets).size === assets.length;
  return (!this.backendVersion || this.backendVersion === PLAN_MODULE_VERSION) &&
    this.h?.user?.is_admin === true && this.config?.read_only !== true && (household || scoped);
 }
 nativeAdminAllowed(){return this.canAuthor()&&this.config?.owner===undefined&&this.config?.asset_ids===undefined;}
 nativeEditorGroups(){
  const owner=this.config?.owner,assets=this.config?.asset_ids;
  if(!this.canAuthor()||typeof owner!=="string"||!owner.trim()||owner==="unassigned"||!Array.isArray(assets)||!assets.length)return [];
  // The backend alone qualifies owner, exact registry IDs and native actions.
  return (this.authoring?.editor_groups||[]).filter(group=>group?.owner===owner&&group?.config?.type==="custom:scheduler-card"&&group.config.discover_existing===false&&Array.isArray(group.config.include)&&group.config.include.length>0);
 }
 nativeScopedAllowed(){return this.authoring?.scheduler_available===true&&this.nativeEditorGroups().length>0;}
 nativeEditorAllowed(){return this.nativeAdminAllowed()||this.nativeScopedAllowed();}
 nativeEditorConfig(){
  if(this.nativeAdminAllowed())return {type:"custom:scheduler-card",title:false,discover_existing:true,sort_by:["state","relative-time"],display_options:{primary_info:["{name}","{entity}: {action}"],secondary_info:["{days} · {time} · {relative-time}"],icon:"entity"}};
  return this.nativeScopedAllowed()?this.nativeEditorGroups()[this.nativeEditorGroup]?.config||null:null;
 }
 clearNativeAdmin(){this.nativeAdminCard?.remove();this.nativeAdminCard=null;this.nativeAdminFold=null;this.nativeAdminConfig=null;}
 nativeAdminLive(fold){const config=this.nativeEditorConfig();return fold?.isConnected&&fold===this.nativeAdminFold&&fold.open&&this.nativeEditorAllowed()&&config&&(!this.nativeAdminCard||this.nativeAdminConfig===JSON.stringify(config))&&this.page==="authoring"&&this.authoring?.scheduler_available;}
 mountNativeAdmin(fold){
  if(this.authoring?.catalogPending||this.authoring?.catalogError||!this.nativeAdminLive(fold))return;
  const host=fold.querySelector("[data-native-host]");if(!host||this.nativeAdminCard?.parentElement===host)return;
  if(!customElements.get("scheduler-card")){
   host.textContent=this.t("nativeCardMissing");
   // Resource loading can finish after the Planning card was connected.
   if(this.waitingNativeFold!==fold){this.waitingNativeFold=fold;customElements.whenDefined("scheduler-card").then(()=>{if(this.waitingNativeFold===fold)this.waitingNativeFold=null;if(this.nativeAdminLive(fold))this.mountNativeAdmin(fold);});}
   return;
  }
  try{const config=this.nativeEditorConfig(),native=document.createElement("scheduler-card");native.setConfig(config);native.hass=this.h;host.replaceChildren(native);this.nativeAdminCard=native;this.nativeAdminConfig=JSON.stringify(config);}catch{host.textContent=this.t("nativeCardMissing");}
 }
 replaceMarkup(markup,preserve){
  // Keep the connected native disclosure (and its native editor instance)
  // while replacing only its surrounding Planning markup. No reparenting
  // or private Scheduler API; other views retain the ordinary render path.
  if(preserve&&this.nativeAdminLive(this.nativeAdminFold)){
   const template=document.createElement("template");template.innerHTML=markup;
   let current=this.nativeAdminFold.parentElement,next=template.content.querySelector("[data-native-admin]");
   const pairs=[];
   while(current&&next&&current.nodeName===next.nodeName&&current!==this.shadowRoot){
    const parent=current.parentNode,newParent=next.parentNode;
    if(!parent||!newParent||parent.nodeName!==newParent.nodeName)break;
    pairs.push([current,next,parent,newParent]);
    current=parent;next=newParent;
   }
   if(current===this.shadowRoot&&next===template.content){
    // Update only the contextual group selector, not the connected editor.
    const oldLabel=this.nativeAdminFold.querySelector("[data-native-group-label]"),newLabel=template.content.querySelector("[data-native-group-label]");
    if(oldLabel&&newLabel){const oldSelect=oldLabel.querySelector("select"),newSelect=newLabel.querySelector("select");if(oldSelect&&newSelect){oldLabel.hidden=newLabel.hidden;oldSelect.innerHTML=newSelect.innerHTML;oldSelect.disabled=newSelect.disabled;oldSelect.value=String(this.nativeEditorGroup);}}
    for(const [oldNode,newNode,parent,newParent] of pairs){
     const siblings=[...newParent.childNodes],index=siblings.indexOf(newNode);
     for(const child of [...parent.childNodes])if(child!==oldNode)child.remove();
     oldNode.before(...siblings.slice(0,index));oldNode.after(...siblings.slice(index+1));
    }
    return;
   }
  }
  this.clearNativeAdmin();this.shadowRoot.innerHTML=markup;
 }
 bindNativeAdmin(){
  const fold=this.shadowRoot.querySelector("[data-native-admin] > details");if(!fold)return;if(fold===this.nativeAdminFold){if(fold.open)this.mountNativeAdmin(fold);return;}
  this.nativeAdminFold=fold;
  fold.querySelector("[data-native-group]")?.addEventListener("change",event=>{if(this.authoring?.catalogPending||this.authoring?.catalogError)return;const index=Number(event.target.value);if(!Number.isInteger(index)||index<0||index>=this.nativeEditorGroups().length)return;this.nativeEditorGroup=index;this.nativeAdminCard?.remove();this.nativeAdminCard=null;if(fold.open)this.mountNativeAdmin(fold);});
  fold.addEventListener("toggle",()=>{if(fold!==this.nativeAdminFold||!fold.isConnected)return;if(fold.open)this.mountNativeAdmin(fold);else{this.clearNativeAdmin();if(this.page==="authoring")void this.refresh(true);}});
 }
 pages(){return ["overview","upcoming","other",...(this.canAuthor()?["authoring"]:[])];}
 planAttention(rows) {
  const count=predicate=>rows.filter(predicate).length;
  return [["blocked",count(row=>row.status==="blocked")],["unknown",count(row=>row.status==="unknown"||row.quality==="unknown")],
  ["unavailablePlan",count(row=>row.quality==="unavailable")],["partial",count(row=>row.quality==="partial")],["overdueDeadline",
  count(row=>this.isOverdue(row))],["elapsedStart",count(row=>row.start_elapsed===true)]].filter(([,n])=>n>0).map(([key,n])=>n+
  " · "+this.t(key)).join(" / ");
 }
 sourceHealth(data){const owners=Array.isArray(data?.unavailable_owners)?data.unavailable_owners:[];return owners.length?rhiUxState({title:this.t("sourceUnavailable"),detail:owners.map(owner=>this.domainTitle(owner)).join(" · "),state:"attention"}):"";}
 domainTitle(owner){return !owner||owner==="unassigned"?this.t("unassigned"):String(owner).split(/[_\s-]+/).filter(Boolean).map(word=>word[0].toUpperCase()+word.slice(1)).join(" ");}
 assetDisclosure(identity,title,summary,body,forceOpen=false){return '<div data-plan-asset-fold="'+rhiUxEscape(identity)+'">'+rhiUxAssetDisclosure({title,summary,content:body,open:forceOpen||this.openAssetGroups?.has(identity)===true})+'</div>';}
 targetGroups(rows,render,overview=null) {
  const t=k=>this.t(k),groups=new Map(),bucket=owner=>{
    if(!groups.has(owner))groups.set(owner,{
      targets:[],plans:[]
    });
    return groups.get(owner);
  };
  for(const [i,row] of rows.entries())bucket(row.owner||"unassigned").targets.push([row,i]);
  for(const group of ["upcoming","other"])for(const [index,row] of (overview?.[group]||[]).entries())bucket(row.owner||"unassigned").plans.push({
    row,group,index
  });
  const contents=({
    targets,plans
  },owner)=>{
    const assets=new Map(),get=ids=>{
      const key=JSON.stringify([...new Set(ids)].sort());
      if(!assets.has(key))assets.set(key,{
        targets:[],plans:[],labels:[]
      });
      return assets.get(key);
    };
    for(const item of targets){
      const [row]=item,b=get(row.asset_id?[row.asset_id]:[]);
      b.targets.push(item);
      if(row.label&&!b.labels.includes(row.label))b.labels.push(row.label);
    }
    for(const item of plans)get(item.row.asset_ids||[]).plans.push(item);
    const section=(kind,title,content)=>content?'<div data-plan-'+kind+'><h4>'+rhiUxEscape(t(title))+'</h4>'+content+'</div>':"";
    const grouped=(kind,items,asset,key,body)=>{
      if(!items.length)return "";
      const label=this.compactTargets(asset.labels)||this.compactTargets(asset.plans[0]?.row.native_details?.targets)||JSON.parse(key).join(" · ")||t(kind==="targets"?"targetApprovals":"assetPlans"),
      identity=JSON.stringify(["settings",owner,kind,key]),editing=kind==="targets"&&items.some(([row])=>row.target_id===this.targetEdit?.targetId);
      return '<div data-asset-set="'+rhiUxEscape(key)+'">'+(items.length>1?this.assetDisclosure(identity,label,String(items.length),
      body,editing):body)+'</div>';
    };
    const buckets=[...assets];
    return section("schedules","assetPlans",buckets.map(([key,asset])=>grouped("schedules",asset.plans,asset,key,asset.plans.map(({
      row,group,index
    })=>this.planRow(row,group,index)).join(""))).join(""))+section("targets","targetApprovals",buckets.map(([key,asset])=>grouped("targets",
    asset.targets,asset,key,asset.targets.map(([row,i])=>'<div data-target-row data-target-label="'+rhiUxEscape([row.label,row.owner,
    row.asset_id,row.target_id].filter(Boolean).join(" ").toLowerCase())+'">'+render(row,i)+'</div>').join(""))).join(""));
  };
  if(this.config?.owner!==undefined)return contents({
    targets:[...rows.entries()].map(([i,row])=>[row,i]),plans:[...groups.values()].flatMap(g=>g.plans)
  },this.config.owner);
  return [...groups].map(([owner,items])=>{
    const count=items.targets.filter(([row])=>row.approved).length,subtitle=[items.targets.length?t("targetApprovals"):"",items.plans.length?t("schedules"):""].filter(Boolean).join(" · "),
    attention=this.planAttention(items.plans.map(item=>item.row)),value=[items.targets.length?count+"/"+items.targets.length+
    " · "+t("approve"):"",items.plans.length?items.plans.length+" · "+t("schedules"):"",attention].filter(Boolean).join(" · ");
    return '<div data-target-owner="'+rhiUxEscape(owner)+'">'+rhiUxAssetDisclosure({
      title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle,value,severity:attention?"warning":"",content:contents(items,
      owner),open:this.openTargetGroups?.has(owner)===true||this.openDomains?.has(owner)===true
    })+'</div>';
  }).join("");
 }

 shortTime(row,includeDay=true) {
  if(!row?.start_at)return "";
  const date=new Date(row.start_at);
  if(!Number.isFinite(date.valueOf()))return "";
  try{
    const zone=this.h?.config?.time_zone,options={
      hour:"2-digit",minute:"2-digit",hour12:false,...(zone?{
        timeZone:zone
      }:{
      })
    };
    const time=new Intl.DateTimeFormat(this.locale(),options).format(date);
    return row.horizon==="today"||row.horizon==="tomorrow"?(includeDay?this.t(row.horizon)+" ":"")+time:row.horizon==="later"?new Intl.DateTimeFormat(this.locale(),
    {
      ...options,month:"short",day:"numeric"
    }).format(date):this.formatSiteDateTime(row.start_at);
  }
  catch{
    return this.formatSiteDateTime(row.start_at);
  }
 }
 deadlineEvidence(row){const due=(this.page==="authoring"?this.authoring?.overview:this.data)?.summary?.next_due;return due?.time_kind==="deadline"&&due.owner===row.owner&&due.identity_namespace===row.identity_namespace&&due.plan_id===row.plan_id?due:null;}
 isOverdue(row){return typeof row.deadline_overdue==="boolean"?row.deadline_overdue:this.deadlineEvidence(row)?.overdue===true;}
 planTime(row) {
  const start=this.shortTime(row),qualifiedDeadline=row.deadline&&["owner","read_only"].includes(row.management)&&["scheduled",
  "running","blocked"].includes(row.status)&&["confirmed","estimated","partial"].includes(row.quality);
  if(qualifiedDeadline&&(this.isOverdue(row)||!start||row.status!=="scheduled"))return this.t(this.isOverdue(row)?"overdueDeadline":"deadline")+
  " · "+this.formatSiteDateTime(row.deadline);
  return row.start_elapsed===true&&start?this.t("elapsedStart")+" · "+start:start;
 }
 planCount(n){return n+" "+this.t(n===1?"onePlan":"plansCount");}
 sectionTitle(title,subtitle,icon){return '<div class="planning-section-title"><ha-icon icon="'+rhiUxEscape(icon)+'"></ha-icon><div><h3>'+rhiUxEscape(this.t(title))+'</h3><small>'+rhiUxEscape(this.t(subtitle))+'</small></div></div>';}
 compactTargets(values){const names=(values||[]).filter(Boolean);return names.slice(0,2).join(" · ")+(names.length>2?" · +"+(names.length-2)+" "+this.t("moreTargets"):"");}
 planRow(row,group,index) {
  const t=k=>this.t(k),key=JSON.stringify([row.identity_namespace,row.owner,row.plan_id]),when=this.planTime(row),status=t(row.status),
  quality=t(row.quality),target=this.compactTargets(row.native_details?.targets)||((["owner","read_only"].includes(row.management))?(row.outlook||t("ownerManaged")):""),
  title=rhiUxEscape(row.title);
  return '<div data-plan-detail="'+rhiUxEscape(key)+'"><details class="rhiUxAssetDisclosure"'+(this.openPlanDetails?.has(key)?' open':'')+
  '><summary><span class="planning-plan-title"><ha-icon icon="'+rhiUxEscape(rhiUxDomainIcon(row.owner))+'"></ha-icon><span><strong>'+
  title+'</strong>'+(target?'<small>'+rhiUxEscape(target)+'</small>':"")+'</span></span><span class="planning-plan-meta">'+
  (when?'<span>'+rhiUxEscape(when)+'</span>':"")+'<span class="planning-plan-state" data-status="'+rhiUxEscape(row.status)+
  '" title="'+rhiUxEscape(quality)+'">'+rhiUxEscape(status)+'</span>'+(row.quality!=="confirmed"?'<small>'+rhiUxEscape(quality)+
  '</small>':"")+'</span></summary><div>'+rhiUxAssetFactGrid(this.facts(row))+'</div></details>'+this.rowActions(row,group,index)+
  '</div>';
 }
 renderAuthoring() {
  const t=k=>this.t(k);
  const a=this.authoring,limited=a.targets_complete===false,transition=a.targets_complete!==undefined&&this.nativeAdminAllowed()&&this.showTargetCatalog===limited,
  hideLegacy=a.targets.length>32&&!this.showTargetCatalog&&!limited;
  let content=this.sourceHealth(a.overview)+this.sectionTitle("householdSettings","householdHint","mdi:cog-outline")+
  (this.nativeEditorAllowed()&&a.scheduler_available?'<div data-native-admin>'+rhiUxAssetDisclosure({
    title:t(this.nativeAdminAllowed()?"nativeAdmin":"nativeScoped"),icon:"mdi:calendar-outline",subtitle:t("nativeShort"),content:'<p>'+
    rhiUxEscape(t(this.nativeAdminAllowed()?"nativeAdminNote":"nativeScopedNote"))+'</p>'+(this.nativeScopedAllowed()?'<label data-native-group-label'+
    (this.nativeEditorGroups().length>1?"":" hidden")+'>'+rhiUxEscape(t("nativeGroup"))+' <select data-native-group'+(a.catalogPending||a.catalogError?" disabled":"")+
    '>'+this.nativeEditorGroups().map((group,i)=>'<option value="'+i+'" '+(i===this.nativeEditorGroup?"selected":"")+'>'+
    rhiUxEscape(group.owner+" · "+group.domain)+'</option>').join("")+'</select></label>':"")+'<div data-native-host></div>'
  })+'</div>':"")+this.sectionTitle("domainSettings","domainHint","mdi:layers-outline")+(a.targets.length&&!hideLegacy?'<p class="planning-target-note">'+
  rhiUxEscape(t("targetNote"))+'</p>':"")+((limited||a.targets.length>32||this.showTargetCatalog)&&!a.catalogPending&&!a.catalogError?'<div data-target-catalog><button type="button" data-nav="target-catalog">'+
  rhiUxEscape(t(this.showTargetCatalog?"collapseTargets":"configureTargets"))+'</button><small>'+a.targets.filter(row=>row.approved).length+
  ' / '+a.targets.length+(limited?' · '+rhiUxEscape(t("existingTargets")):"")+'</small>'+(transition?'<p role="status">'+
  rhiUxEscape(t("catalogLoading"))+'</p>':"")+'</div>':"")+((a.targets.length>12)&&!hideLegacy?'<label data-target-search-label>'+
  rhiUxEscape(t("searchTargets"))+'<input type="search" data-target-search value="'+rhiUxEscape(this.targetQuery)+'"></label>':"")+
  '<div class="plan-list">'+this.targetGroups(hideLegacy?[]:a.targets,(row,i)=>row.read_only?'<p>'+rhiUxEscape((row.label||t("targetUnavailable"))+
  " · "+t("readOnlyTarget")+" · "+row.owner+" / "+row.asset_id)+'</p>':'<label><input type="checkbox" data-target="'+
  i+'" '+(row.approved?"checked":"")+' '+(!this.canChangeTarget(row,!row.approved)||this.busy||this.targetEdit?"disabled":"")+
  '>'+rhiUxEscape((row.label||t("targetUnavailable"))+" · "+t("approve"))+'</label>'+((this.config?.owner&&row.owner==="unassigned"&&row.approved&&row.available)?'<button data-assign="'+
  i+'" type="button" class="rhiUxQuickAction" '+(this.targetEdit?"disabled":"")+'>'+rhiUxEscape(t("assignContext"))+
  '</button>':"")+this.targetRelationship(row,i),a.overview)+'</div>';
  if(a.overview?.complete===false)content+=rhiUxState({
    title:t("incomplete"),state:"attention"
  });
  if(a.catalogPending||a.catalogError)content+=rhiUxState({
    state:a.catalogPending?"loading":"unavailable",title:t(a.catalogPending?"catalogLoading":"catalogUnavailable")
  })+(a.catalogError?this.buttonRefresh():"");
  else if(!a.scheduler_available)content+=rhiUxState({
    state:"unavailable",title:t("schedulerMissing")
  });
  else if(!this.nativeEditorAllowed()&&a.editor_groups?.length)content+=rhiUxState({
    state:"attention",title:t("nativeScopeNote")
  });
  return content;
 }
 renderOverview(filters) {
  const t=k=>this.t(k);
  const summary=this.data.summary||{
  },next=summary.next_activity,due=summary.next_due,all=[...(this.data.upcoming||[]),...(this.data.other||[])],count=h=>all.filter(row=>row.horizon===h&&row.status==="scheduled").length,
  attention=all.filter(row=>this.planAttention([row])).length,unavailable=Array.isArray(this.data.unavailable_owners)?this.data.unavailable_owners.length:0,
  knownCount=h=>this.data.complete||count(h)>0?count(h):"—",attentionDetailText=[!this.data.complete?t("knownAttention"):"",
  unavailable?String(unavailable)+" · "+t("sourceCount"):""].filter(Boolean).join(" · ");
  const kpi=(label,value,cls="",detail="")=>'<div class="rhiUxAssetFact '+cls+'"><small>'+rhiUxEscape(label)+'</small><b>'+
  rhiUxEscape(String(value))+'</b>'+(detail?'<span>'+rhiUxEscape(detail)+'</span>':"")+'</div>';
  const dueDeadline=due?.time_kind==="deadline"&&due?.at;
  let content='<div class="planning-kpis">'+(dueDeadline?kpi(t(due.overdue?"overdueDeadline":"deadline"),this.formatSiteDateTime(due.at),
  "planning-coming"+(due.overdue?" planning-attention":""),due.title||""):kpi(t("comingUp"),next?.start_at?this.shortTime(all.find(row=>row.plan_id===next.plan_id&&row.identity_namespace===next.identity_namespace&&row.owner===next.owner)||next):next?.title||"—",
  "planning-coming",next?.title||""))+kpi(t("todayPlans"),knownCount("today"),"",!this.data.complete?t("knownPlans"):"")+
  kpi(t("tomorrowPlans"),knownCount("tomorrow"),"",!this.data.complete?t("knownPlans"):"")+kpi(t("later"),knownCount("later"),
  "",!this.data.complete?t("knownPlans"):"")+kpi(t("attention"),attention+unavailable||(!this.data.complete?"—":0),"planning-attention",
  attentionDetailText)+'</div>'+filters;
  const groups=new Map(),attentionGroups=new Map();
  for(const group of ["upcoming","other"]){
    for(const [index,row] of (this.data[group]||[]).entries()){
      const owner=row.owner||"unassigned",visible=(this.page==="overview"||this.page===group)&&(!this.horizon||row.horizon===this.horizon);
      if(!visible||this.config?.owner!==undefined){
        if(!attentionGroups.has(owner))attentionGroups.set(owner,[]);
        attentionGroups.get(owner).push(row);
      }
      if(!visible)continue;
      if(!groups.has(owner))groups.set(owner,[]);
      groups.get(owner).push({
        row,group,index
      });
    }
  }
  const attentionDetail=[...attentionGroups].map(([owner,rows])=>[this.domainTitle(owner),this.planAttention(rows)]).filter(([,
  attention])=>attention).map(([owner,attention])=>owner+": "+attention).join(" · ");
  if(!this.data.complete)content+=rhiUxState({
    title:t("incomplete"),state:"attention"
  });
  content+=this.sourceHealth(this.data);
  if(attentionDetail)content+=rhiUxState({
    title:t("attention"),detail:attentionDetail,state:"attention"
  });
  const render=items=>{
    const sections=new Map();
    for(const item of items){
      const row=item.row;
      const section=row.status==="paused"?"paused":row.status==="running"||row.status==="completed"||row.status==="blocked"?row.status:row.horizon||"unknown";
      if(!sections.has(section))sections.set(section,[]);
      sections.get(section).push(item);
    }
    return ["today","tomorrow","later","running","blocked","paused","unknown","completed"].filter(section=>sections.has(section)).map(section=>'<section data-plan-section="'+
    section+'"><h4>'+rhiUxEscape(t(section))+'</h4>'+renderAssets(sections.get(section),section)+'</section>').join("");
  };
  const renderAssets=(items,section)=>{
    const buckets=new Map();
    for(const item of items){
      const key=JSON.stringify([...(item.row.asset_ids||[])].sort());
      if(!buckets.has(key))buckets.set(key,[]);
      buckets.get(key).push(item);
    }
    return [...buckets].map(([key,rows])=>{
      const body=rows.map(({
        row,group,index
      })=>this.planRow(row,group,index)).join("");
      return rows.length>1?this.assetDisclosure(JSON.stringify(["overview",rows[0].row.owner,section,key]),this.compactTargets(rows[0].row.native_details?.targets)||JSON.parse(key).join(" · ")||t("schedules"),
      String(rows.length),body):body;
    }).join("");
  };
  content+='<div class="plan-list">'+([...groups].length?[...groups].sort(([,a],[,b])=>{
    const rank=items=>Math.min(...items.map(({
      row,group
    })=>group==="upcoming"&&row.start_at&&Number.isFinite(Date.parse(row.start_at))?Date.parse(row.start_at):Infinity));
    const ar=rank(a),br=rank(b);
    return ar===br?0:ar<br?-1:1;
  }).map(([owner,items])=>{
    const first=items[0].row,when=this.planTime(first)||t(first.status),label=first.title+(first.horizon?" · "+t(first.horizon):""),
    attention=this.planAttention(items.map(item=>item.row));
    return this.config?.owner!==undefined?render(items):'<div data-plan-owner="'+rhiUxEscape(owner)+'">'+rhiUxAssetDisclosure({
      title:this.domainTitle(owner),icon:rhiUxDomainIcon(owner),subtitle:attention?label+" · "+when:label,value:attention?(this.planCount(items.length)+
      " · "+attention):(when+" · "+this.planCount(items.length)),severity:attention?"warning":"",content:render(items),open:this.openDomains?.has(owner)===true
    })+'</div>';
  }).join(""):rhiUxState({
    title:t(this.data.complete?"empty":"emptyIncomplete"),state:this.data.complete?"empty":"attention"
  }))+'</div>';
  return content;
 }
 render(message) {
  const assetFolds=[...this.shadowRoot.querySelectorAll("[data-plan-asset-fold]")];
  if(assetFolds.length){
    const open=new Set(this.openAssetGroups||[]);
    for(const el of assetFolds){
      if(el.querySelector("details")?.open)open.add(el.dataset.planAssetFold);
      else open.delete(el.dataset.planAssetFold);
    }
    this.openAssetGroups=open;
  }
  const domainFolds=[...this.shadowRoot.querySelectorAll("[data-plan-owner]")];
  if(domainFolds.length){
    const open=new Set(this.openDomains||[]);
    for(const el of domainFolds){
      if(el.querySelector("details")?.open)open.add(el.dataset.planOwner);
      else open.delete(el.dataset.planOwner);
    }
    this.openDomains=open;
  }
  const targetFolds=[...this.shadowRoot.querySelectorAll("[data-target-owner]")];
  if(targetFolds.length){
    this.openTargetGroups=new Set(targetFolds.filter(el=>el.querySelector("details")?.open).map(el=>el.dataset.targetOwner));
    this.openDomains=new Set(this.openTargetGroups);
  }
  const folds=[...this.shadowRoot.querySelectorAll("[data-plan-detail]")];
  if(folds.length)this.openPlanDetails=new Set(folds.filter(el=>el.querySelector("details")?.open).map(el=>el.dataset.planDetail));
  const t=k=>this.t(k),pages=this.pages();
  const shell=rhiUxDomainShell({
    compact:false,domain:t("planning"),modules:[{
      id:"planning",label:t("planning"),items:pages.filter(id=>["overview","authoring"].includes(id)).map(id=>({
        id,label:t(id==="authoring"?"settings":id),target:id
      }))
    }],activeModule:"planning",activeItem:this.page==="authoring"?"authoring":"overview"
  }).replace('<div class="rhiUxCompactIdentity">','<div class="rhiUxCompactIdentity"><ha-icon icon="mdi:calendar-outline"></ha-icon>');
  const filters=this.page==="authoring"?"":rhiUxContextBar({
    label:"",controls:[{
      label:t("allPlans"),target:"overview",pressed:this.page==="overview"&&!this.horizon
    },...["today","tomorrow","later"].map(h=>({
      label:t(h),target:"horizon:"+h,pressed:this.horizon===h
    })),{
      label:t("other"),target:"other",pressed:this.page==="other"
    }]
  });
  let content="";

 if(message)content=rhiUxState({title:t(message),state:message==="loading"?"loading":"unavailable"});
 else if(this.page==="authoring"&&this.authoring) content=this.renderAuthoring();
 else if(this.data) content=this.renderOverview(filters);
 if(this.nativeNavigationNotice&&this.page==="authoring")content=rhiUxState({state:"attention",title:t("nativeRecordUnavailable")})+content;
 if(this.backendVersion&&this.backendVersion!==PLAN_MODULE_VERSION)content=rhiUxState({state:"attention",title:t("versionMismatch"),detail:t("staleRefresh")})+content;
 if(!message&&this.pending)content=rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:this.pending.title,subtitle:[t(this.pending.enabled?"enable":"pause"),...(this.pending.reviewTargets||[]).map(label=>label||t("unknown"))].join(" · ")}),actions:rhiUxQuickActionBar({label:t("actions"),actions:[{label:t("confirm"),target:"confirm",enabled:!this.busy},{label:t("cancel"),target:"cancel",enabled:!this.busy}]})})+content;
 const feedback=this.feedback?rhiUxWriteFeedback({state:this.feedback==="saved"?"success":"error",message:t(this.feedback)}):"";
  const heroPage={
    overview:["planning","heroDescription","heroAlt"],upcoming:["upcoming","upcomingHeroDescription","upcomingHeroAlt"],other:["other",
    "otherHeroDescription","otherHeroAlt"],authoring:["settings","settingsHeroDescription","settingsHeroAlt"]
  }
  [this.page]||["planning","heroDescription","heroAlt"];
  const heroImage={
    overview:"planning-overview.webp",upcoming:"planning-upcoming.webp",other:"planning-other.webp",authoring:"planning-authoring.webp"
  }
  [this.page]||"planning-overview.webp";
  const markup='<style>'+RHI_BUNDLED_CORE_CSS+PLAN_CSS+'</style><div class="rhi-ux-root planning-card">'+(this.config?.embedded===true?"":shell)+
  rhiUxPageTemplate({
    hero:this.config?.embedded===true?"":rhiUxPageHero({
      title:t(heroPage[0]),description:t(heroPage[1]),image:"/rhi_planning/frontend/"+heroImage+"?v="+PLAN_MODULE_VERSION,imageAlt:t(heroPage[2]),
      imageFocal:({
        overview:{
          x:72,y:55
        },upcoming:{
          x:77,y:52
        },other:{
          x:76,y:54
        },authoring:{
          x:78,y:50
        }
      }
      [this.page]||{
        x:72,y:55
      })
    }),context:this.config?.embedded===true?rhiUxContextBar({
      label:"",controls:pages.filter(id=>["overview","authoring"].includes(id)).map(id=>({
        label:t(id==="authoring"?"settings":id),target:id,pressed:(this.page==="authoring"?id==="authoring":id==="overview")
      }))
    }):"",actions:message?rhiUxQuickActionBar({
      label:t("actions"),actions:[{
        label:t("refresh"),target:"refresh",enabled:!this.busy
      }]
    }):"",content:feedback+content+(message?"":'<details><summary>'+rhiUxEscape(t("refresh"))+'</summary>'+this.buttonRefresh()+
    '</details>')
  })+rhiUxTechnicalFooter({
    product:t("planning"),uxVersion:PLAN_MODULE_VERSION,backendVersion:this.backendVersion||"",issue:this.backendVersion&&this.backendVersion!==PLAN_MODULE_VERSION?t("versionMismatch"):"",
    severity:"warning"
  })+'</div>';
 this.replaceMarkup(markup,!message);this.bindNativeAdmin();
  this.shadowRoot.querySelectorAll("[data-nav]").forEach(el=>el.addEventListener("click",()=>void this.navigate(el.dataset.nav)));
  const targetSearch=this.shadowRoot.querySelector("[data-target-search]");
  if(targetSearch){
    const filter=()=>{
      this.targetQuery=targetSearch.value.toLowerCase();
      for(const el of this.shadowRoot.querySelectorAll("[data-target-row]"))el.hidden=!el.querySelector("[data-target-binding]")&&!el.dataset.targetLabel.includes(this.targetQuery);
      if(this.targetQuery)for(const group of this.shadowRoot.querySelectorAll("[data-target-owner],[data-plan-asset-fold]")){
        if([...group.querySelectorAll("[data-target-row]")].some(el=>!el.hidden)){
          const detail=group.querySelector("details");
          if(detail)detail.open=true;
        }
      }
    };
    targetSearch.addEventListener("input",filter);
    filter();
  }
  this.shadowRoot.querySelectorAll("[data-target]").forEach(el=>el.addEventListener("change",()=>void this.approveTarget(Number(el.dataset.target),
  el.checked)));
  this.shadowRoot.querySelectorAll("[data-assign]").forEach(el=>el.addEventListener("click",()=>void this.approveTarget(Number(el.dataset.assign),
  true)));
  this.shadowRoot.querySelectorAll("[data-target-binding]").forEach(el=>el.addEventListener("submit",event=>{
    event.preventDefault();
    void this.saveTargetRelationship(el.elements.mode.value,el.elements.owner.value,el.elements.asset.value);
  }));
 }
 relationshipModes(row){if(this.authoring?.catalogPending||this.authoring?.catalogError)return [];return [...(this.canBindTarget(row)?["approve"]:[]),...(row?.association_available&&!row.approved&&!row.read_only&&this.nativeAdminAllowed()?["read-only"]:[])];}
 targetRelationship(row,index) {
  const t=k=>this.t(k),modes=this.relationshipModes(row);
  if(!modes.length)return "";
  const editing=this.targetEdit?.targetId===row.target_id;
  if(!editing)return rhiUxQuickActionBar({
    label:t("actions"),actions:[{
      label:t("editTarget"),target:"target-edit:"+index,enabled:!this.busy&&!this.targetEdit
    }]
  });
  const modeLabel=mode=>t(mode==="approve"?"bindTarget":"associateReadOnly");
  return '<form data-target-binding><h4>'+rhiUxEscape(row.label||t("targetUnavailable"))+'</h4><label>'+rhiUxEscape(t("targetRelationship"))+
  ' <select name="mode">'+modes.map(mode=>'<option value="'+mode+'">'+rhiUxEscape(modeLabel(mode))+'</option>').join("")+
  '</select></label>'+modes.map(mode=>'<p>'+rhiUxEscape(t(mode==="approve"?"bindNote":"associateNote"))+'</p>').join("")+
  '<label>'+rhiUxEscape(t("semanticOwner"))+' <input name="owner" required value="'+rhiUxEscape(row.owner==="unassigned"?"":row.owner)+
  '"></label><label>'+rhiUxEscape(t("semanticAsset"))+' <input name="asset" required value="'+rhiUxEscape(row.asset_id===row.target_id?"":row.asset_id)+
  '"></label><button type="submit" class="rhiUxQuickAction primary" '+(this.busy?"disabled":"")+'>'+rhiUxEscape(t("saveTarget"))+
  '</button></form>'+rhiUxQuickActionBar({
    label:t("actions"),actions:[{
      label:t("cancel"),target:"target-edit-cancel",enabled:!this.busy
    }]
  });
 }
 async saveTargetRelationship(mode, owner, asset_id) {
  const edit = this.targetEdit;
  const authoring = this.authoring;
  if (!edit || this.busy || !this.canAuthor() || this.page !== "authoring") return;
  const index = authoring?.targets?.findIndex(row => row.target_id === edit.targetId) ?? -1;
  const row = authoring?.targets?.[index];
  if (authoring?.revision !== edit.revision || !row || !this.relationshipModes(row).includes(mode)) {
    this.targetEdit = null;
    this.feedback = "failed";
    await this.refresh(true);
    return;
  }
  if (!owner?.trim() || !asset_id?.trim()) return;
  this.targetEdit = null;
  await this.approveTarget(index, mode === "approve", {owner, asset_id});
 }
 canChangeTarget(row,approved){if(this.authoring?.catalogPending||this.authoring?.catalogError||!row||row.read_only||!this.canAuthor())return false;const owner=this.config?.owner;if(owner!==undefined&&row.owner!==owner&&!(approved&&row.owner==="unassigned"))return false;return approved?row.available===true:row.approved===true;}
 canBindTarget(row){return !this.authoring?.catalogPending&&!this.authoring?.catalogError&&this.nativeAdminAllowed()&&row?.available===true&&!row.read_only&&!row.provider_owned&&row.owner==="unassigned"&&row.asset_id===row.target_id;}
 async approveTarget(index, approved, association = null) {
  if (this.targetEdit || this.busy || this.authoring?.catalogPending || this.authoring?.catalogError ||
      !this.h?.user?.is_admin || !this.canAuthor()) return;
  const row = this.authoring?.targets?.[index];
  if (!row || row.read_only || (!association && !this.canChangeTarget(row, approved))) return;
  if (association && (!association.owner?.trim() || !association.asset_id?.trim() ||
      !this.nativeAdminAllowed() ||
      (approved ? !this.canBindTarget(row) : (!row.association_available || row.approved)))) return;
  const seq = ++this.seq;
  const revision = this.authoring.revision;
  this.busy = true;
  this.feedback = null;
  this.render();
  try {
    if (!await this.available(seq)) return;
    if (!this.canAuthor()) throw Error("unverified");
    const request = {target_id: row.target_id, approved, expected_revision: revision};
    if (association) {
      if (!approved) request.association_only = true;
      request.owner = association.owner.trim();
      request.asset_id = association.asset_id.trim();
    }
    if (this.config?.owner !== undefined) request.scope_owner = this.config.owner;
    if (this.config?.asset_ids !== undefined) request.scope_asset_ids = this.config.asset_ids;
    if (approved && this.config?.owner !== undefined) request.owner = this.config.owner;
    const result = await this.api("set_target_approval", request);
    if (seq !== this.seq) return;
    const data = await this.read(seq);
    if (!data) return;
    this.setAuthoring(data);
    this.watchEntity = this.data?.status_entity_id || null;
    // The returned revision alone is not evidence that the binding was saved.
    const confirmed = result.revision === revision + 1 && data.revision === result.revision &&
      !data.catalogError && data.targets.some(item =>
        item.target_id === row.target_id && item.approved === approved &&
        (request.owner === undefined || item.owner === request.owner) &&
        (!association || item.read_only === !approved && item.asset_id === request.asset_id));
    this.feedback = confirmed ? "saved" : "failed";
  } catch {
    if (seq === this.seq) {
      this.authoring = null;
      this.data = null;
      this.feedback = "failed";
    }
  } finally {
    if (seq === this.seq) {
      this.busy = false;
      this.render();
    }
  }
 }
 buttonRefresh(){return rhiUxQuickActionBar({label:this.t("actions"),actions:[{label:this.t("refresh"),target:"refresh",enabled:!this.busy}]});}
 canReviewNativeRecord(row){return row?.can_set_enabled===true||typeof row?.native_control_revision==="string"&&row.native_control_revision.length>0;}
 async openNativeRecord(group,index){
  if(!this.canAuthor()||this.nativeAdminAllowed()||!["upcoming","other"].includes(group))return;
  const row=this.data?.[group]?.[index],reviewed=row&&{plan_id:row.plan_id,owner:row.owner,identity_namespace:row.identity_namespace,management:row.management,can_set_enabled:row.can_set_enabled,native_control_revision:row.native_control_revision},config=this.config,user=this.h?.user?.id;
  if(!reviewed||reviewed.identity_namespace!=="ha_scheduler"||reviewed.management!=="native"||reviewed.owner!==config?.owner||!this.canReviewNativeRecord(reviewed))return;
  this.nativeNavigationNotice=false;
  this.page="authoring";this.horizon=null;this.pending=null;this.feedback=null;
  await this.refresh();
  if(this.config!==config||this.h?.user?.id!==user||this.page!=="authoring"||!this.canAuthor())return;
  const current=[...(this.data?.upcoming||[]),...(this.data?.other||[])].filter(row=>
    row.identity_namespace==="ha_scheduler"&&row.management==="native"&&row.plan_id===reviewed.plan_id&&row.owner===reviewed.owner&&this.canReviewNativeRecord(row)&&
    (!reviewed.native_control_revision||row.native_control_revision===reviewed.native_control_revision));
  const map=this.authoring?.schedule_editor_groups;
  const exact=map&&Object.hasOwn(map,reviewed.plan_id)?map[reviewed.plan_id]:null;
  const groups=this.nativeEditorGroups(),matches=groups.map((item,i)=>({item,i})).filter(({item})=>exact&&item.owner===exact.owner&&item.domain===exact.domain);
  if(current.length!==1||matches.length!==1||this.authoring?.catalogPending||this.authoring?.catalogError||!this.nativeScopedAllowed()){
    this.nativeNavigationNotice=true;this.render();return;
  }
  this.nativeEditorGroup=matches[0].i;this.render();
  const fold=this.nativeAdminFold;if(fold){fold.open=true;this.mountNativeAdmin(fold);fold.scrollIntoView?.({block:"nearest"});}
 }
 async navigate(target) {
  if (this.busy) return;
  if (target.startsWith("native-record:")) {
    const [, group, index] = target.split(":");
    await this.openNativeRecord(group, Number(index));
    return;
  }
  this.nativeNavigationNotice = false;
  if (target === "target-edit-cancel") {
    this.targetEdit = null;
    if (this.sourceRefreshDeferred) await this.refresh(true);
    else this.render();
    return;
  }
  if (target.startsWith("target-edit:")) {
    if (this.targetEdit || this.page !== "authoring" || !this.canAuthor()) return;
    const index = Number(target.slice(12));
    const row = this.authoring?.targets?.[index];
    if (!row || !this.relationshipModes(row).length) return;
    this.targetEdit = {targetId: row.target_id, revision: this.authoring.revision};
    if (this.readingSeq === this.seq) {
      ++this.seq;
      this.sourceRefreshDeferred = true;
    }
    this.render();
    return;
  }
  if (this.targetEdit) {
    if (target === "refresh" || ["overview", "upcoming", "other", "authoring"].includes(target)) {
      this.targetEdit = null;
    } else {
      return;
    }
  }
  if (target === "target-catalog") {
    this.showTargetCatalog = !this.showTargetCatalog;
    this.targetQuery = "";
    this.render();
    await this.refresh(true);
    return;
  }
  if (target.startsWith("horizon:")) {
    const horizon = target.slice(8);
    if (!["today", "tomorrow", "later"].includes(horizon)) return;
    this.horizon = horizon;
    this.page = "upcoming";
    this.pending = null;
    this.feedback = null;
    if (!this.data) await this.refresh();
    else this.render();
    return;
  }
  if (target === "refresh") {
    this.feedback = null;
    await this.refresh();
    return;
  }
  if (target === "native-admin") {
    if (!this.nativeAdminAllowed()) return;
    this.page = "authoring";
    this.horizon = null;
    this.pending = null;
    this.feedback = null;
    await this.refresh();
    const fold = this.nativeAdminFold;
    if (fold) {
      fold.open = true;
      this.mountNativeAdmin(fold);
      fold.scrollIntoView?.({block: "nearest"});
    }
    return;
  }
  if (["overview", "upcoming", "other", "authoring"].includes(target)) {
    if (target === "authoring" && !this.canAuthor()) return;
    const leavingEditor = this.page === "authoring";
    this.page = target;
    this.horizon = null;
    this.pending = null;
    this.feedback = null;
    if (leavingEditor || target === "authoring" || !this.data) {
      await this.refresh();
      return;
    }
    this.render();
    return;
  }
  if (target === "cancel") {
    this.pending = null;
    await this.refresh(true);
    return;
  }
  if (target === "confirm") {
    await this.commit();
    return;
  }
  if (target.startsWith("owner:")) {
    const [, group, index] = target.split(":");
    const row = ["upcoming", "other"].includes(group) ? this.data?.[group]?.[Number(index)] : null;
    const path = this.ownerRoute(row);
    if (path && typeof window !== "undefined") window.location.assign(path);
    return;
  }
  const [group, index] = target.split(":");
  const row = this.data?.[group]?.[Number(index)];
  if (row?.can_set_enabled && this.canAuthor()) {
    this.pending = {
      plan_id: row.plan_id, title: row.title, enabled: !row.enabled,
      expected_enabled: row.enabled, reviewTargets: [...(row.native_details?.targets || [])],
      ...(typeof row.native_control_revision === "string" && row.native_control_revision
        ? {expected_control_revision: row.native_control_revision} : {}),
    };
    if (this.readingSeq === this.seq) ++this.seq;
    this.render();
  }
 }
 async commit() {
  if (this.busy || !this.pending || !this.canAuthor()) return;
  const {title, reviewTargets, ...request} = this.pending;
  const seq = ++this.seq;
  this.busy = true;
  this.feedback = null;
  this.render();
  try {
    if (!await this.available(seq)) return;
    if (!this.canAuthor()) throw Error("unverified");
    if (this.config?.owner !== undefined) request.owner = this.config.owner;
    if (this.config?.asset_ids !== undefined) request.asset_ids = this.config.asset_ids;
    const result = await this.api("set_schedule_enabled", request);
    if (seq !== this.seq) return;
    const fresh = await this.read(seq, {forRefresh: true});
    if (!fresh) return;
    const data = this.page === "authoring" ? fresh.overview : fresh;
    if (this.page === "authoring") this.setAuthoring(fresh);
    else this.data = data;
    this.watchEntity = data.status_entity_id || null;
    const confirmed = result.confirmed && [...data.upcoming, ...data.other].some(row =>
      row.identity_namespace === "ha_scheduler" && row.plan_id === request.plan_id &&
      row.can_set_enabled && row.enabled === request.enabled &&
      (!request.expected_control_revision || row.native_control_revision === request.expected_control_revision));
    this.feedback = confirmed ? "saved" : "failed";
  } catch {
    if (seq === this.seq) {
      this.data = null;
      if (this.page === "authoring") this.authoring = null;
      this.feedback = "failed";
    }
  } finally {
    if (seq === this.seq) {
      this.busy = false;
      this.pending = null;
      this.render();
    }
  }
 }
}
if(!customElements.get("rhi-planning-overview-card"))customElements.define("rhi-planning-overview-card",PlanningOverviewCard);

if(typeof window!=="undefined"){
 window.customCards=window.customCards||[];
 if(!window.customCards.some(card=>card.type==="rhi-planning-overview-card"))window.customCards.push({type:"rhi-planning-overview-card",name:"RHI Planning",description:"RHI Planning dashboard",preview:false});
}
