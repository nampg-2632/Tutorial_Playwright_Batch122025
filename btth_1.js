const { chromium } = require("playwright");

(async () => {
  // Mở browser
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  // Truy cập trang bài tập
  await page.goto(
    "https://material.playwrightvn.com/01-xpath-register-page.html"
  );

  // Dữ liệu test
  const username = "nampg";
  const email = "nam@example.com";

  // Nhập Username
  await page.locator('//input[@id="username"]').fill(username);

  // Nhập Email
  await page.locator('//input[@id="email"]').fill(email);

  // Gender (Male)
  const gender = page.locator('//input[@name="gender" and @value="male"]');
  await gender.check();

  // Hobbies
  const hobbyReading = page.locator(
    '//input[@name="hobbies" and @value="reading"]'
  );
  const hobbyTraveling = page.locator(
    '//input[@name="hobbies" and @value="traveling"]'
  );
  await hobbyReading.check();
  await hobbyTraveling.check();

  // Interested (Multiple Select)
  await page.locator('//select[@id="interests"]').selectOption(["Technology"]);

  // Country
  await page.locator('//select[@id="country"]').selectOption("United Kingdom");

  // Date of Birth
  await page.locator('//input[@id="dob"]').fill("1999-09-19");

  //   // Click Đăng ký
  await page.click('//button[@type="submit"]');

  //   // ============================
  //   // 🔍 Kiểm tra user trong bảng
  //   // ============================
  const lastRowUsername = page.locator(
    '//table[@id="userTable"]/tbody/tr[last()]/td[2]'
  );
  const lastRowEmail = page.locator(
    '//table[@id="userTable"]/tbody/tr[last()]/td[3]'
  );

  console.log("Username table:", await lastRowUsername.textContent());
  console.log("Email table:", await lastRowEmail.textContent());

  // Tạm dừng 5 giây để xem kết quả
  await page.waitForTimeout(5000);

  await browser.close();
})();
