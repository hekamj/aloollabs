app_name = "aloollabs"
app_title = "Aloollabs"
app_publisher = "Alool Technologies"
app_description = "Web application by alool"
app_email = "aloolsoft@gmail.com"
app_license = "mit"
app_logo_url = "/assets/aloollabs/web/favicon.svg"

# Apps
# ------------------

# required_apps = []

# Each item in the list will be shown as an app in the apps page
# add_to_apps_screen = [
# 	{
# 		"name": "aloollabs",
# 		"logo": "/assets/aloollabs/logo.png",
# 		"title": "Aloollabs",
# 		"route": "/aloollabs",
# 		"has_permission": "aloollabs.api.permission.has_app_permission"
# 	}
# ]

# Includes in <head>
# ------------------

# include js, css files in header of desk.html
# app_include_css = "/assets/aloollabs/css/aloollabs.css"
# app_include_js = "/assets/aloollabs/js/aloollabs.js"

# include js, css files in header of web template
# web_include_css = "/assets/aloollabs/css/aloollabs.css"
# web_include_js = "/assets/aloollabs/js/aloollabs.js"

# include custom scss in every website theme (without file extension ".scss")
# website_theme_scss = "aloollabs/public/scss/website"

# include js, css files in header of web form
# webform_include_js = {"doctype": "public/js/doctype.js"}
# webform_include_css = {"doctype": "public/css/doctype.css"}

# include js in page
# page_js = {"page" : "public/js/file.js"}

# include js in doctype views
# doctype_js = {"doctype" : "public/js/doctype.js"}
# doctype_list_js = {"doctype" : "public/js/doctype_list.js"}
# doctype_tree_js = {"doctype" : "public/js/doctype_tree.js"}
# doctype_calendar_js = {"doctype" : "public/js/doctype_calendar.js"}

# Svg Icons
# ------------------
# include app icons in desk
# app_include_icons = "aloollabs/public/icons.svg"

# Home Pages
# ----------

# application home page (will override Website Settings)
# home_page = "login"

# website user home page (by Role)
# role_home_page = {
# 	"Role": "home_page"
# }

# Generators
# ----------

# automatically create page for each record of this doctype
# website_generators = ["Web Page"]

# automatically load and sync documents of this doctype from downstream apps
# importable_doctypes = [doctype_1]

# Jinja
# ----------

# add methods and filters to jinja environment
# jinja = {
# 	"methods": "aloollabs.utils.jinja_methods",
# 	"filters": "aloollabs.utils.jinja_filters"
# }

# Installation
# ------------

# before_install = "aloollabs.install.before_install"
# after_install = "aloollabs.install.after_install"

# Uninstallation
# ------------

# before_uninstall = "aloollabs.uninstall.before_uninstall"
# after_uninstall = "aloollabs.uninstall.after_uninstall"

# Integration Setup
# ------------------
# To set up dependencies/integrations with other apps
# Name of the app being installed is passed as an argument

# before_app_install = "aloollabs.utils.before_app_install"
# after_app_install = "aloollabs.utils.after_app_install"

# Integration Cleanup
# -------------------
# To clean up dependencies/integrations with other apps
# Name of the app being uninstalled is passed as an argument

# before_app_uninstall = "aloollabs.utils.before_app_uninstall"
# after_app_uninstall = "aloollabs.utils.after_app_uninstall"

# Desk Notifications
# ------------------
# See frappe.core.notifications.get_notification_config

# notification_config = "aloollabs.notifications.get_notification_config"

# Permissions
# -----------
# Permissions evaluated in scripted ways

# permission_query_conditions = {
# 	"Event": "frappe.desk.doctype.event.event.get_permission_query_conditions",
# }
#
# has_permission = {
# 	"Event": "frappe.desk.doctype.event.event.has_permission",
# }

# Document Events
# ---------------
# Hook on document methods and events


# fixtures = [
#     "Custom Field",
    
#     {
#         "dt": "Site Block",
#         "filters": []
           
#     },
  
#     {
#         "dt": "Site Page",
#         "filters": []
           
#     },
#     {
#         "dt": "Sector",
#         "filters": []
           
#     },

  
# ]

# doc_events = {
# 	"*": {
# 		"on_update": "method",
# 		"on_cancel": "method",
# 		"on_trash": "method"
# 	}
# }

# Scheduled Tasks
# ---------------

# scheduler_events = {
# 	"all": [
# 		"aloollabs.tasks.all"
# 	],
# 	"daily": [
# 		"aloollabs.tasks.daily"
# 	],
# 	"hourly": [
# 		"aloollabs.tasks.hourly"
# 	],
# 	"weekly": [
# 		"aloollabs.tasks.weekly"
# 	],
# 	"monthly": [
# 		"aloollabs.tasks.monthly"
# 	],
# }

# Testing
# -------

# before_tests = "aloollabs.install.before_tests"

# Overriding Methods
# ------------------------------
#
# override_whitelisted_methods = {
# 	"frappe.desk.doctype.event.event.get_events": "aloollabs.event.get_events"
# }
#
# each overriding function accepts a `data` argument;
# generated from the base implementation of the doctype dashboard,
# along with any modifications made in other Frappe apps
# override_doctype_dashboards = {
# 	"Task": "aloollabs.task.get_dashboard_data"
# }

# exempt linked doctypes from being automatically cancelled
#
# auto_cancel_exempted_doctypes = ["Auto Repeat"]

# Ignore links to specified DocTypes when deleting documents
# -----------------------------------------------------------

# ignore_links_on_delete = ["Communication", "ToDo"]

# Request Events
# ----------------
# before_request = ["aloollabs.utils.before_request"]
# after_request = ["aloollabs.utils.after_request"]

# Job Events
# ----------
# before_job = ["aloollabs.utils.before_job"]
# after_job = ["aloollabs.utils.after_job"]

# User Data Protection
# --------------------

# user_data_fields = [
# 	{
# 		"doctype": "{doctype_1}",
# 		"filter_by": "{filter_by}",
# 		"redact_fields": ["{field_1}", "{field_2}"],
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_2}",
# 		"filter_by": "{filter_by}",
# 		"partial": 1,
# 	},
# 	{
# 		"doctype": "{doctype_3}",
# 		"strict": False,
# 	},
# 	{
# 		"doctype": "{doctype_4}"
# 	}
# ]

# Authentication and authorization
# --------------------------------

# auth_hooks = [
# 	"aloollabs.auth.validate"
# ]

# Automatically update python controller files with type annotations for this app.
# export_python_type_annotations = True

# default_log_clearing_doctypes = {
# 	"Logging DocType Name": 30  # days to retain logs
# }
home_page = "web"

website_redirects = [
    # {"source": "/", "target": "web/home"},
    {"source": "/index", "target": "/"},
    # {"source": "/web", "target": "/home"},
    {"source": "/contact", "target": "/web/contact"},
    # {"source": "/projects", "target": "/web/projects"},
    # {"source": "/services", "target": "/web/services"},
    {"source": "/about", "target": "/web/about"},
    {"source": "/blog", "target": "/web/blog"},
    # {"source": "/news", "target": "/web/news"},
    # {"source": "/faq", "target": "/web/faq"},
    # {"source": "/jobs", "target": "/web/careers"},
    # {"source": "/jobs", "target": "/web/jobs"},
    # {"source": "/terms", "target": "/web/terms"},
    # {"source": "/privacy", "target": "/web/privacy"},
    # {"source": "/cookie-policy", "target": "/web/cookie-policy"},
    # {"source": "/sitemap", "target": "/web/sitemap"},
    # {"source": "/terms-and-conditions", "target": "/web/terms-and-conditions"},
    # {"source": "/404", "target": "/notfound"},
   
    
]

website_route_rules = [{'from_route': '/web/<path:app_path>', 'to_route': 'web'},]