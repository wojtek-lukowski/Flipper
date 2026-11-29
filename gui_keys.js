let serial = require("serial");
let eventLoop = require("event_loop");
let gui = require("gui");
let loadingView = require("gui/loading");
let emptyView = require("gui/empty_screen");
let dialogView = require("gui/dialog");
let viListView = require("gui/vi_list");


// let isLEDOn = false;


// serial.setup("usart", 115200);

// while (1) {
// let line = serial.readln(1000);
//     if (line !== undefined) {
//         print(line);
//     }
// }

let views = {
    helloDialog: dialogView.make(),
    emptyView: emptyView.make()
};

eventLoop.subscribe(views.helloDialog.input, function (_sub, button, gui, eventLoop, views) {
    if (button === "center") {
      // serial.write(0x01);
      views.helloDialog.set("text", "Center pressed");
      gui.viewDispatcher.switchTo(views.helloDialog);
    } else if (button === "left") {
      // serial.write(0x00);
      views.helloDialog.set("text", "Left pressed");
      gui.viewDispatcher.switchTo(views.helloDialog);
    } else if (button === "right") {
      views.helloDialog.set("text", "Down pressed");
      gui.viewDispatcher.switchTo(views.helloDialog);
    } else if (button === "back") {
      views.helloDialog.set("text", "Back pressed");
      eventLoop.stop();
    }
}, gui, eventLoop, views);

eventLoop.subscribe(gui.viewDispatcher.navigation, function (_sub, _item, eventLoop) {
    eventLoop.stop(); // Exits the script (or switch to a previous view)
}, eventLoop);

// eventLoop.subscribe(views.helloDialog.input, function (_sub, button, gui, views) {
//     if (button === "center" && !isLEDOn) {
//       serial.write(0x01);
//       views.helloDialog.set("text", "Sending LED ON");
//       gui.viewDispatcher.switchTo(views.helloDialog);
//       isLEDOn = true;
//     } else if (button === "center" && isLEDOn) {
//       serial.write(0x00);
//       views.helloDialog.set("text", "Sending LED OFF");
//       gui.viewDispatcher.switchTo(views.helloDialog);
//       isLEDOn = false;
//     } else if (button === "back") {
//       gui.viewDispatcher.switchTo(views.empty);
//     }
// }, gui, views);

views.helloDialog.set("text", "Hello");
views.helloDialog.set("center", "OK");
views.helloDialog.set("left", "L");
views.helloDialog.set("right", "R");
// views.helloDialog.set("top", "UP");
// views.helloDialog.set("bottom", "DOWN");
// views.helloDialog.set("return", "BACK");
gui.viewDispatcher.switchTo(views.helloDialog);
eventLoop.run();