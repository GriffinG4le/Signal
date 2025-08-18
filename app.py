from flask import Flask, render_template, request, jsonify
import os
import requests

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/about")
def about():
    return render_template("about.html")

@app.route("/contact")
def contact():
    return render_template("contact.html")

@app.route("/subscribe", methods=["POST"])
def subscribe():
    try:
        data = request.get_json()
        email = data.get('email')
        
        if not email:
            return jsonify({"success": False, "error": "Email is required"}), 400
        
        # Get Mailchimp credentials from environment variables
        # Set these in your environment or .env file:
        # MAILCHIMP_API_KEY=your_api_key_here
        # MAILCHIMP_LIST_ID=your_list_id_here
        api_key = os.environ.get('MAILCHIMP_API_KEY')
        list_id = os.environ.get('MAILCHIMP_LIST_ID')
        
        if not api_key or not list_id:
            return jsonify({"success": False, "error": "Server configuration error"}), 500
        
        # Extract server prefix from API key (e.g., "us1" from "abc123-us1")
        server_prefix = api_key.split('-')[-1]
        
        # Mailchimp API v3 endpoint
        url = f"https://{server_prefix}.api.mailchimp.com/3.0/lists/{list_id}/members"
        
        # Prepare the data for Mailchimp
        mailchimp_data = {
            "email_address": email,
            "status": "subscribed"
        }
        
        # Make request to Mailchimp API
        response = requests.post(
            url,
            json=mailchimp_data,
            auth=('anystring', api_key),
            headers={'Content-Type': 'application/json'}
        )
        
        if response.status_code == 200:
            return jsonify({"success": True})
        elif response.status_code == 400 and "already subscribed" in response.text.lower():
            return jsonify({"success": True})  # Treat as success if already subscribed
        else:
            return jsonify({"success": False, "error": "Failed to subscribe"}), 400
            
    except Exception as e:
        return jsonify({"success": False, "error": "Server error"}), 500

if __name__ == "__main__":
    app.run(debug=True)