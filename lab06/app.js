import { analyseMarks, buildReport } from "./analytics.js";
import { createTracker } from "./tracker.js";
const products = [{ id: 1, title: "  Nova   X1 ", price: 49999, stock: 5 }, { id: 2, title: "Orbit Lite", price: 27999, stock: 0 }, { id: 3, title: "Aero Buds", price: 6999, stock: 12 }];
const a = createTracker(), b = createTracker();
a.add(20, 15); b.add(40); a.reset();
const out = { marks: analyseMarks(["78", "45", "90", "60"]), empty: analyseMarks([]), report: buildReport(products, "nova"), trackers: { a: a.current(), b: b.current() } };
if (typeof document !== "undefined") document.getElementById("out").textContent = JSON.stringify(out, null, 2);
else console.log(out.marks, out.trackers);
