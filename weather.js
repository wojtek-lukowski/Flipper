let serial = require("serial");
let eventLoop = require("event_loop");
let gui = require("gui");
let menuView = require("gui/menu");
let textInputView = require("gui/text_input");
let loadingView = require("gui/loading");
let dialogView = require("gui/dialog");
let icon = require("gui/icon");
let flipper = require("flipper");
let submenuView = require("gui/submenu");

serial.setup("usart", 115200);

let views = {
    helloDialog: dialogView.make(),
    loadingView: dialogView.make(),
    cityInput: textInputView.makeWith({
        header: "Enter city:",
        minLength: 0,
        maxLength: 32,
        defaultText: flipper.getName(),
        defaultTextClear: true,
    }),
    citySelector: submenuView.makeWith({
        header: "Select city:",
    }, [
        "Dusseldorf",
        "Poznan",
        "Warszawa",
        "Other",
    ]),
};

// eventLoop.subscribe(views.helloDialog.input, function (_sub, button, gui, views) {
//   if (button === "center") {
//     views.helloDialog.set("text", "This does nothing");
//     gui.viewDispatcher.switchTo(views.helloDialog);
//   } else if (button === "left") {
//       // while (serial.readln(100) !== undefined) {}
//       serial.write(0);
//       let line = serial.readln(1000);
//       if (line === "OK") {
//           views.helloDialog.set("text", "LED OFF");
//         } else {
//           views.helloDialog.set("text", "LED OFF");
//         }
//         gui.viewDispatcher.switchTo(views.helloDialog);
//       } else if (button === "right") {
//         // while (serial.readln(100) !== undefined) {}
//         serial.write(1);
//         let line = serial.readln(1000);
//         if (line === "OK") {
//           views.helloDialog.set("text", "LED ON");
//         } else {
//           views.helloDialog.set("text", "LED ON");
//         }
//       gui.viewDispatcher.switchTo(views.helloDialog);
//     }
// }, gui, views);

eventLoop.subscribe(views.citySelector.chosen, function (_sub, index, value, gui, eventLoop, views) {
    if (index === 0|| index === 1 || index === 2) {
      serial.write(index);
      let line = serial.readln(1000);
      views.helloDialog.set("text", "city: " + value);
      gui.viewDispatcher.switchTo(views.helloDialog);
    } else if (index === 3) {
      eventLoop.subscribe(eventLoop.timer("oneshot", 1000), function (_sub, _, gui, views) {
        gui.viewDispatcher.switchTo(views.cityInput);
      }, gui, views);
    }
}, gui, eventLoop, views);

eventLoop.subscribe(views.cityInput.input, function (_sub, city, gui, views) {
  views.cityInput.set("defaultText", city);
  serial.write(city, 0x0a);
  let line = serial.readln(5000);

  if (line !== undefined) {
    views.helloDialog.set("text", line);
  }

  // views.helloDialog.set("text", "city: " + city);
  gui.viewDispatcher.switchTo(views.helloDialog);
}, gui, views);

eventLoop.subscribe(gui.viewDispatcher.navigation, function (_sub, _item, eventLoop) {
    eventLoop.stop();
}, eventLoop);

gui.viewDispatcher.switchTo(views.cityInput);
eventLoop.run();
