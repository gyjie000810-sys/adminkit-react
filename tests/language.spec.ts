import { expect, test } from "@playwright/test";

for (const width of [320, 1440]) {
  test(`keyboard language switch closes the previous menu at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/pages-profile");

    const theme = page.getByRole("button", { name: /^Color mode/ });
    const language = page.getByRole("button", { name: "Language" });
    await theme.focus();
    await theme.press("ArrowUp");
    await expect(
      page.getByRole("button", { name: "Auto", exact: true })
    ).toBeFocused();

    await page.keyboard.press("Tab");
    await expect(language).toBeFocused();
    await expect(theme).toHaveAttribute("aria-expanded", "false");
    await page.keyboard.press("ArrowUp");
    const chinese = page.getByRole("button", { name: "简体中文" });
    await expect(chinese).toBeFocused();
    await page.keyboard.press("Enter");

    const translatedLanguage = page.getByRole("button", {
      name: "语言",
      exact: true,
    });
    await expect(translatedLanguage).toBeFocused();
    await expect(translatedLanguage).toHaveAttribute("aria-expanded", "false");
    await expect(
      page.getByRole("button", { name: /^外观模式/ })
    ).toHaveAttribute("aria-expanded", "false");
    await expect(page).toHaveURL(/\/pages-profile$/);
    await expect(
      page.getByRole("heading", { name: "个人资料", exact: true })
    ).toBeVisible();
  });
}

test("language preference is scoped and updates profile metadata", async ({
  page,
}) => {
  await page.addInitScript(() => {
    if (sessionStorage.getItem("language-test-seeded")) return;
    sessionStorage.setItem("language-test-seeded", "true");
    localStorage.setItem("language", "zh-CN");
    localStorage.setItem("adminkit_config_language:/another-app/", "en");
  });
  await page.goto("/pages-profile");
  await expect(page).toHaveTitle(/^Profile \|/);
  const description = page.locator('meta[name="description"]');
  await expect(description).toHaveAttribute("content", /User profile demo/);

  await page.getByRole("button", { name: "Language" }).click();
  await page.getByRole("button", { name: "简体中文" }).click();
  await page.reload();

  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page).toHaveTitle(/^个人资料 \|/);
  await expect(description).toHaveAttribute("content", /个人资料示例/);

  await page.getByRole("button", { name: "语言", exact: true }).click();
  await expect(page.getByRole("button", { name: "简体中文" })).toHaveAttribute(
    "aria-pressed",
    "true"
  );
  await page.getByRole("button", { name: "English" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle(/^Profile \|/);
  await expect(description).toHaveAttribute("content", /User profile demo/);
  expect(
    await page.evaluate(() => ({
      current: localStorage.getItem("adminkit_config_language:/"),
      otherPath: localStorage.getItem("adminkit_config_language:/another-app/"),
      generic: localStorage.getItem("language"),
    }))
  ).toEqual({ current: "en", otherPath: "en", generic: "zh-CN" });
});
