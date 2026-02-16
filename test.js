const { JSDOM } = require('jsdom');
const { expect } = require('chai');

describe('Calculator Tests', function() {
    let dom;
    let window;
    let document;
    let appendToDisplay;

    beforeEach(function() {
        // Create a new DOM for each test
        dom = new JSDOM(`
            <!DOCTYPE html>
            <html>
                <body>
                    <input id="display" type="text" value="0">
                </body>
            </html>
        `);
        
        window = dom.window;
        document = window.document;
        global.document = document;
        global.window = window;

        // Define appendToDisplay function within test context
        appendToDisplay = function(value) {
            const display = document.getElementById("display");

            if(display.value === "clear") {
                display.value = "0";
                return;
            }

            if(display.value === "0" && value !== ".") {
                display.value = value;
            } else {
                display.value += value;
            }
        };
    });

    describe('appendToDisplay()', function() {
        it('should replace "0" with a single digit', function() {
            const display = document.getElementById("display");
            appendToDisplay("5");
            expect(display.value).to.equal("5");
        });

        it('should append a digit to existing value', function() {
            const display = document.getElementById("display");
            display.value = "5";
            appendToDisplay("3");
            expect(display.value).to.equal("53");
        });

        it('should handle decimal point', function() {
            const display = document.getElementById("display");
            display.value = "5";
            appendToDisplay(".");
            expect(display.value).to.equal("5.");
        });

        it('should append decimal to initial "0"', function() {
            const display = document.getElementById("display");
            appendToDisplay(".");
            expect(display.value).to.equal("0.");
        });

        it('should reset display when value is "clear"', function() {
            const display = document.getElementById("display");
            display.value = "clear";
            appendToDisplay("5");
            expect(display.value).to.equal("0");
        });

        it('should append multiple digits', function() {
            const display = document.getElementById("display");
            appendToDisplay("1");
            appendToDisplay("2");
            appendToDisplay("3");
            expect(display.value).to.equal("123");
        });

        it('should handle zero after initial append', function() {
            const display = document.getElementById("display");
            appendToDisplay("5");
            appendToDisplay("0");
            expect(display.value).to.equal("50");
        });

        it('should append operator symbols', function() {
            const display = document.getElementById("display");
            display.value = "5";
            appendToDisplay("+");
            expect(display.value).to.equal("5+");
        });
    });
});
