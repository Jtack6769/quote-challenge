const picture = "logan2story.webp";

// Template literal (cleanest)
const html = `<div style="background: url('${picture}') center / cover no-repeat;"></div>`;

// String concatenation
const htmlConcat = '<div style="background: url(\'' + picture + '\') center / cover no-repeat;"></div>';