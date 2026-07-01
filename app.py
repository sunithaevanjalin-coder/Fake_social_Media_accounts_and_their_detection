from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allows your frontend to talk to this backend safely

@app.route('/predict', methods=['POST'])
def check_profile():
    try:
        data = request.json
        followers = int(data['followers_count'])
        following = int(data['friends_count'])
        
        # Simple rule: If following is 10 times bigger than followers, it's a fake account
        if following > (followers * 10):
            prediction = True  # Fake Profile
        else:
            prediction = False # Real Profile

        return jsonify({'is_fake': prediction})
    except Exception as e:
        return jsonify({'error': str(e)}), 400

if __name__ == '__main__':
    app.run(debug=True, port=5000)
