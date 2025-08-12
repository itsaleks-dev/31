const BASE_URL = 'https://jsonplaceholder.typicode.com';
const norm = (endpoint) => (endpoint.startsWith('/') ? endpoint : `/${endpoint}`);

async function request(method, endpoint, body) {
  try {
    const res = await fetch(`${BASE_URL}${norm(endpoint)}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });

    let parsed;
    const ct = res.headers.get('content-type') || '';
    if (ct.includes('application/json')) {
      parsed = await res.json();
    } else {
      parsed = await res.text();
    }

    return { ok: res.ok, status: res.status, data: parsed, errorMessage: res.ok ? null : `Error: ${res.status}` };
  } catch (e) {
    console.error('Network/Fetch error:', e.message);
    return { ok: false, status: 0, data: null, errorMessage: e.message };
  }
}

//GET
async function getData(endpoint) {
    const r = await request('GET', endpoint);
    if (r.ok) {
        console.log('GET result:', r.data);
        return r.data;
    }
    if (r.status) {
        console.error(`GET error: status ${r.status}`);
        return r.status;
    }
    console.error('GET fetch error:', r.errorMessage);
    return r.errorMessage
}

//POST
async function postDATA(endpoint, data) {
    const r = await request('POST', endpoint, data);
    if (r.ok) {
        console.log('POST result:', r.data);
        return r.data
    }
    console.error(`PORT error: ${r.status || r.errorMessage}`);
    return r.status ? `Error: ${r.status}` : r.errorMessage;
}

//PUT
async function putDATA(id, data) {
    const r = await request('PUT', `/posts/${id}`, data);
    if (r.ok) {
        console.log('PUT result:', r.data);
        return r.data;
    }
    console.error(`PUT error: ${r.status || r.errorMessage}`);
    return r.status ? `Error: ${r.status}` : r.errorMessage;
}

//PATCH
async function patchDATA(id, data) {
    const r = await request('PATCH', `/posts/${id}`, data);
    if (r.ok) {
        console.log('PATCH result:', r.data);
        return r.data;
    }
    console.error(`PATCH error: ${r.status || r.errorMessage}`);
    return r.status ? `Error: ${r.status}` : r.errorMessage;
}

//DELETE
async function deleteData(id) {
    const r = await request('DELETE', `/posts/${id}`);
    if (r.ok) {
        console.log(`Post with id ${id} has been successfully deleted`);
        return true;
    }
    if (r.status) {
        console.error(`Failed to delete post with id ${id}. Status: ${r.status}`);
        return r.status;
    }
    console.error(`Error during deletion: ${r.errorMessage}`);
    return r.errorMessage;
}

getData('posts');
postDATA('posts', { title: 'New', body: 'Content', userId: 1});
putDATA(1, { title: 'Updated', body: 'New content', userId: 1});
patchDATA(1, {title: 'Patched only'});
deleteData(1);