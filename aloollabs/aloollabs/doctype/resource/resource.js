// Copyright (c) 2025, Alool Technologies and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Resource", {
// 	refresh(frm) {

// 	},
// });
frappe.ui.form.on("Resource", {
	refresh(frm) {
		if (frm.is_new()) {
			frm.set_value("route", "");
		}
	},


    validate: function (frm) {
        if (frm.doc.title && !frm.doc.route) {
          frm.set_value("route", frappe.scrub(frm.doc.title, "-"));
        }
      },
});
