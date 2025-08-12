const BASE_URL = "http://localhost:5001/api/v1";


describe("registration", () => {
  test("user registration with correct data", async () => {
    const userName = `sooraj-${Math.random() * 10000}`;
    const password = "pass";
    const email = `${userName}@gmail.com`;

    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        userName,
        password,
      }),
    });

    const resData = await res.json();

    expect(resData.statusCode).toBe(201);
  });

  test("user registration with no email", async () => {
    const userName = `sooraj-${Math.random() * 10000}`;
    const password = "pass";
    const email = `${userName}@gmail.com`;

    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        userName,
        password,
      }),
    });

    const resData = await res.json();

    expect(resData.statusCode).toBe(400);
  });
});

describe("login", () => {
  const userName = `sooraj-${Math.random() * 10000}`;
  const password = "pass";
  const email = `${userName}@gmail.com`;

  beforeAll(async () => {
    await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        userName,
        password,
      }),
    });
  });

  test("user registration with wrong password", async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        userName,
        password: "1234",
      }),
    });

    const resData = await res.json();

    expect(resData.statusCode).toBe(400);
  });

  test("user login with correct data", async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        userName,
        password,
      }),
    });

    const resData = await res.json();
    expect(resData.statusCode).toBe(200);
  });
});

describe("room creation", () => {
  const userName = `sooraj-${Math.random() * 10000}`;
  const password = "pass";
  const email = `${userName}@gmail.com`;
  let roomId;
  let token ;

  beforeAll(async () => {
    await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        email,
        userName,
        password,
      }),
    });

    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify({
        userName,
        password,
      }),
    })
    const resData = await loginRes.json();
    token = resData.data.token;
  });

  test("create room" , async() => {
    const res = await fetch(`${BASE_URL}/rooms`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization" : `Bearer ${token}`
      },
      body: JSON.stringify({
        roomName: 'TeamGama'
      })
    })
    const resData = await res.json();
    roomId = resData.data.id;
    expect(resData.statusCode).toBe(201)
  })

  test("join room" , async() => {
    const res = await fetch(`${BASE_URL}/rooms/${roomId}/join`, {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "authorization" : `Bearer ${token}`
      }
    })
    cons
    expect(resData.statusCode).toBe(200)
  })
});
