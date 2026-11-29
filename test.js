let serial = require("serial");
let eventLoop = require("event_loop");

let loadingView = require("gui/loading");
let emptyView = require("gui/empty");
let dialogView = require("gui/dialog");

let isLEDOn = false;


serial.setup("usart", 115200);

// while (1) {
// let line = serial.readln(1000);
//     if (line !== undefined) {
//         print(line);
//     }
// }

let views = {
    loading: loadingView.make(),
    empty: emptyView.make(),
    helloDialog: dialogView.make(),
};

eventLoop.subscribe(views.helloDialog.input, function (_sub, button, gui, views) {
    if (button === "center" && !isLEDOn) {
      serial.write(0x01);
      views.helloDialog.set("text", "Sending LED ON");
      gui.viewDispatcher.switchTo(views.helloDialog);
      isLEDOn = true;
    } else if (button === "center" && isLEDOn) {
      serial.write(0x00);
      views.helloDialog.set("text", "Sending LED OFF");
      gui.viewDispatcher.switchTo(views.helloDialog);
      isLEDOn = false;
    } else if (button === "back") {
      gui.viewDispatcher.switchTo(views.empty);
    }
}, gui, views);


gui.viewDispatcher.switchTo(views.demos);
eventLoop.run();