import {register} from "node:module";
// Next normally resolves this marker. Only the Node test runner needs its empty
// server implementation; application builds retain Next's normal boundary check.
register(new URL("./server-test-loader.mjs",import.meta.url));
