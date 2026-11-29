let serial = require("serial");
let eventLoop = require("event_loop");
let gui = require("gui");

let loadingView = require("gui/loading");
let dialogView = require("gui/dialog");

serial.setup("usart", 115200);

let views = {
    helloDialog: dialogView.make(),
};

eventLoop.subscribe(views.helloDialog.input, function (_sub, button, gui, views) {
  if (button === "center") {
    views.helloDialog.set("text", "This does nothing");
    gui.viewDispatcher.switchTo(views.helloDialog);
  } else if (button === "left") {
      // while (serial.readln(100) !== undefined) {}
      serial.write(0);
      let line = serial.readln(1000);
      if (line === "OK") {
          views.helloDialog.set("text", "LED OFF");
        } else {
          views.helloDialog.set("text", "LED OFF");
        }
        gui.viewDispatcher.switchTo(views.helloDialog);
      } else if (button === "right") {
        // while (serial.readln(100) !== undefined) {}
        serial.write(1);
        let line = serial.readln(1000);
        if (line === "OK") {
          views.helloDialog.set("text", "LED ON");
        } else {
          views.helloDialog.set("text", "LED ON");
        }
      gui.viewDispatcher.switchTo(views.helloDialog);
    }
}, gui, views);

eventLoop.subscribe(gui.viewDispatcher.navigation, function (_sub, _item, eventLoop) {
    eventLoop.stop();
}, eventLoop);


views.helloDialog.set("text", "Control the LED");
// views.helloDialog.set("center", "OK");
views.helloDialog.set("left", "OFF");
views.helloDialog.set("right", "ON");
gui.viewDispatcher.switchTo(views.helloDialog);
eventLoop.run();

// while(1) {
//   serial.write(1);
//   let line = serial.readln(1000);
//   if (line !== undefined) {
//     print(line);
//   }
//   delay(5000);

//   serial.write(0);
//   line = serial.readln(1000);
//   if (line !== undefined) {
//     print(line);
//   }
//   delay(5000);
// }