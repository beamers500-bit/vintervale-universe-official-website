const response = (body, status = 200) => Response.json(body, {
  status,
  headers: { 'Cache-Control': 'no-store' },
});

export async function onRequestGet({ env }) {
  try {
    const { results } = await env.FAN_REVIEWS.prepare(
      'SELECT id, nickname, review FROM fan_reviews WHERE approved_at IS NOT NULL ORDER BY approved_at DESC, id DESC LIMIT 50'
    ).all();
    return response(results);
  } catch {
    return response({ error: 'Reviews are temporarily unavailable.' }, 503);
  }
}

export async function onRequestPost({ request, env }) {
  if (request.headers.get('Origin') !== new URL(request.url).origin) {
    return response({ error: 'Submit your review from the Fan Section.' }, 403);
  }

  let input;
  try {
    const text = await request.text();
    if (text.length > 16384) return response({ error: 'Review is too long.' }, 413);
    input = JSON.parse(text);
  } catch {
    return response({ error: 'Invalid review submission.' }, 400);
  }

  const nickname = typeof input?.nickname === 'string' ? input.nickname.trim() : '';
  const review = typeof input?.review === 'string' ? input.review.trim() : '';
  if (nickname.length > 40 || review.length < 10 || review.length > 2000) {
    return response({ error: 'Use up to 40 characters for your nickname and 10–2,000 for your review.' }, 400);
  }
  try {
    await env.FAN_REVIEWS.prepare('INSERT INTO fan_reviews (nickname, review) VALUES (?, ?)')
      .bind(nickname || null, review).run();
    return response({ received: true }, 201);
  } catch {
    return response({ error: 'Your review could not be saved. Please try again later.' }, 503);
  }
}
