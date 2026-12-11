import React, { useState } from 'react';
import { AuthData } from '../../types/auth-data';
import { useActionCreators } from '../../hooks';
import { userActions } from '../../store/slices/user';

function LoginPage(): JSX.Element {
  const [loginData, setLoginData] = useState<AuthData>({
    email: '',
    password: ''
  });

  const {loginAction} = useActionCreators(userActions);

  const handleFieldChange: React.ChangeEventHandler<HTMLInputElement> = (evt) => {
    const {name, value} = evt.target;
    setLoginData({...loginData, [name]: value});
  };

  const handleSubmit: React.FormEventHandler<HTMLFormElement> = (evt) => {
    evt.preventDefault();

    if (loginData.email && loginData.password) {
      loginAction(loginData);
    }
  };

  return (
    <main className="page__main page__main--login">
      <div className="page__login-container container">
        <section className="login">
          <h1 className="login__title">Sign in</h1>
          <form
            className="login__form form"
            action=""
            onSubmit={handleSubmit}
          >
            <div className="login__input-wrapper form__input-wrapper">
              <label className="visually-hidden">E-mail</label>
              <input
                className="login__input form__input"
                type="email" name="email" placeholder="Email"
                onChange={handleFieldChange}
                value={loginData.email}
                required
              />
            </div>
            <div className="login__input-wrapper form__input-wrapper">
              <label className="visually-hidden">Password</label>
              <input
                className="login__input form__input"
                type="password" name="password" placeholder="Password"
                onChange={handleFieldChange}
                value={loginData.password}
                required
              />
            </div>
            <button className="login__submit form__submit button" type="submit">Sign in</button>
          </form>
        </section>
        <section className="locations locations--login locations--current">
          <div className="locations__item">
            <a className="locations__item-link" href="#">
              <span>Amsterdam</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}

export default LoginPage;
