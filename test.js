const { Builder, By, Key, Browser } = require("selenium-webdriver");

const driver = new Builder().forBrowser(Browser.CHROME).build();

function getRandomInteger(min,max){
min = Math.ceil(min);
max = Math.floor(max);
return Math.floor(Math.random() * (max-min+1))+min;
}
async function runTest() {
  await driver.manage().window().maximize();
  await driver.get("https://demo.evershop.io/");
  await driver.sleep(2000);
  await driver.findElement(By.css(".search__icon")).click();
  await driver.sleep(2000);
  await driver
    .findElement(By.css('input[placeholder="Search"]'))
    .sendKeys("Ceramic Candy", Key.ENTER);
  await driver.quit();
}
runTest();
