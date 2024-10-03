from flask import Blueprint, abort, request, jsonify

from api import db
from apifairy import authenticate
from api.models import User
from api.auth import token_auth
import os

import stripe

stripe.api_key = "sk_test_51Q016BCs1mNHGbNPBz6OBIE3xmaXnTYa6VWe3nGMwsfo7RwlHpOMn4REqaZNm5FNR6gV15oWZSgKpLaua6BciCAK00meciKMhl"

YOUR_DOMAIN = 'http://localhost:3000'

payments = Blueprint('payments', __name__)

@payments.route('/create-checkout-session', methods=['POST'])
@authenticate(token_auth)
def create_checkout_session():
    user_id = token_auth.current_user().id
    try:
        checkout_session = stripe.checkout.Session.create(
            line_items=[
                {
                    # Provide the exact Price ID (for example, pr_1234) of the product you want to sell
                    'price': "price_1Q01AZCs1mNHGbNPwCxvDslu",
                    'quantity': 1,
                },
            ],
            mode='payment',
            success_url=YOUR_DOMAIN,
            cancel_url=YOUR_DOMAIN,
            client_reference_id=user_id,
        )
    except Exception as e:
        return str(e)

    return jsonify({"sessionUrl": checkout_session["url"]})


#os.environ['STRIPE_WEBHOOK_SECRET']

@payments.route('/event', methods=['POST'])
def course_activation():
    event = None
    payload = request.data
    signature = request.headers['STRIPE_SIGNATURE']

    try:
        event = stripe.Webhook.construct_event(
            payload, signature, "whsec_kwPG5IGB3AJK5nXTtdBTh6tknJGPh5IU")
    except Exception as e:
        # the payload could not be verified
        abort(400)

    if event['type'] == 'checkout.session.completed':
        session = event["data"]["object"]
        user_id = session["client_reference_id"]
        user = db.session.get(User, user_id)
        user.course_active = True
        db.session.commit()
    return {'success': True}
