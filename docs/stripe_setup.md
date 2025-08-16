# Stripe setup

Products
1. FlexFix Monthly at 9.99 USD. Create a recurring product with a monthly price.
2. FlexFix Yearly at 99 USD. Create a recurring product with a yearly price.
3. Record the Price IDs. Put them in Vercel environment as STRIPE_MONTHLY_PRICE and STRIPE_YEARLY_PRICE if you add them.

Webhooks
1. Create a webhook endpoint at https://YOUR-APP-URL/api/stripe/webhook
2. Listen to events checkout.session.completed and customer.subscription.updated
3. Put STRIPE_WEBHOOK_SECRET in env

Flow
1. Free users can use basic plans.
2. When user buys Pro, mark their profile as pro in your database after webhook fires.
