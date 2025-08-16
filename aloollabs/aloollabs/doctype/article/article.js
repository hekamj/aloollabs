// Copyright (c) 2025, Alool Technologies and contributors
// For license information, please see license.txt

// Copyright (c) 2016, Frappe Technologies Pvt. Ltd. and contributors
// For license information, please see license.txt

frappe.ui.form.on("Article", {
	refresh: function (frm) {
		frappe.db.get_single_value("Article Settings", "show_cta_in_blog").then((value) => {
			frm.set_df_property("hide_cta", "hidden", !value);
		});

		frm.trigger("add_publish_button");

		generate_google_search_preview(frm);

	},
	title: function (frm) {
		generate_google_search_preview(frm);
		frm.trigger("set_route");
	},
	meta_description: function (frm) {
		generate_google_search_preview(frm);
	},
	blog_intro: function (frm) {
		generate_google_search_preview(frm);
	},
	blog_category(frm) {
		frm.trigger("set_route");
	},
	set_route(frm) {
		if (frm.doc.route) return;
		if (frm.doc.title && frm.doc.blog_category) {
			frm.call("make_route").then((r) => {
				frm.set_value("route", r.message);
			});
		}
	},
	add_publish_button(frm) {
		frm.add_custom_button(frm.doc.published ? __("Unpublish") : __("Publish"), () => {
			frm.set_value("published", !frm.doc.published);
			frm.save();
		});
	},
});

function generate_google_search_preview(frm) {
	if (!(frm.doc.meta_title || frm.doc.title)) return;
	let google_preview = frm.get_field("google_preview");
	let seo_title = (frm.doc.meta_title || frm.doc.title).slice(0, 60);
	let seo_description = (frm.doc.meta_description || frm.doc.blog_intro || "").slice(0, 160);
	let date = frm.doc.published_on ? moment(frm.doc.published_on).format("ll") + "-" : "";
	let route_array = frm.doc.route ? frm.doc.route.split("/") : [];
	route_array.pop();

	google_preview.html(`
		<link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@400&display=swap" rel="stylesheet">
			<div style="font-family: Open Sans; padding: 15px; border: 1px solid #d1d8dd !important; border-radius: 6px;">
				<cite style="font-size: 14px; padding-top: 1px; line-height: 1.3; color: #202124; font-style: normal;">
					${frappe.boot.sitename}
					<span style="color: #5f6368;"> › ${route_array.join(" › ")}</span>
				</cite>
				<div style="font-size: 20px; line-height: 1.3; color: #1a0dab; padding-top: 4px; margin-bottom: 3px;">
						${seo_title}
				</div>
				<p style="color: #545454; max-width: 48em; line-height: 1.58; font-size:14px;">
					<span style="color: #70757a;">${date}</span> ${seo_description}
				</p>
			</div>
	`);
}


frappe.ui.form.on('Article', {
    onload: function(frm) {
  
        // frm.ignore_doctypes_on_cancel_all=["Purchase Request","Request for Quotation", "Purchase Order"];
  
        if (frm.is_new() && frm.doc.creation_type =="Indirect") {
            addReferenceDocsChild(frm);
  
            frm.clear_table('fields');
            // frm.clear_table('references');
  
  
            function addReferenceDocsChild(frm) {
                // Fetch data from the referenced doctype
                frappe.call({
                    method: "fagaaraha.fagaaraha.utils.utils_get_referenced_doc",
                    args: {
                        doctype_name: frm.doc.doctype_name,
                        reference_name: frm.doc.reference_name
                    },
                    callback: function(response) {
                        console.log("API response:", response);
                        // Check if response contains data
                        let data = response.message;
                        if (data) {
                            // Handle additional fields
                            if (data.head_data) {
  
                                frm.set_value({
                                   title: data.head_data.title,
                                   blog_category: data.head_data.blog_category,
                                   blogger: data.head_data.blogger,
                                   route: data.head_data.route,
                                   blog_intro: data.head_data.blog_intro,
                                   content_type: data.head_data.content_type,
                                   content: data.head_data.content,
                                   meta_title: data.head_data.meta_title,
                                   meta_description: data.head_data.meta_description,
                                   meta_image: data.head_data.meta_image,
                                   published: data.head_data.published,
                                   published_on: data.head_data.published_on,
  
  
                                }) }
  
                            // if (data.tables && data.tables.fields) {
                            //     $.each(data.tables.fields, function(_i, e) {
                            //         let item = frm.add_child("fields");
                            //         item.label = e.label;
                            //         item.fieldname = e.fieldname;
                            //         item.fieldtype = e.fieldtype;
                            //         item.options = e.options;
                            //         item.default = e.default;
                                    
                            //     });
                            //     frm.refresh_field('fields');
                            // }
  
  
                            if (!frm.is_new()) {
                                frm.save();
                                frm.reload();
                            }
  
                           
  
  
  
                        } else {
                            console.log("No data found");
                        }
                    }
                });
            }
        }
    }
    });
  