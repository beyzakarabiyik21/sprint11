import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/useAuth";
import { getErrorMessage } from "../api/client";
import { cleanErrors, validateEmail, validatePassword } from "../utils/validate";
import type { Errors } from "../utils/validate";
import Header from "../components/layout/Header";
import FormField from "../components/forms/FormField";

type Field = "email" | "password";

function LoginPage() {
  const { user, login, logout } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<Errors<Field>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    // 1. Alan kontrolleri
    const found = cleanErrors<Field>({
      email: validateEmail(email),
      password: validatePassword(password),
    });
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // 2. API'ye git
    setSubmitting(true);
    setServerError("");
    try {
      await login(email.trim(), password);
      // 3. Başarılı → yönetim sayfası
      navigate("/yonetim");
    } catch (err) {
      // 4. Hata → formun üstünde mesaj; form temizlenmez
      setServerError(getErrorMessage(err, { 401: "E-posta ya da şifre hatalı." }));
      setSubmitting(false);
    }
  }

  if (user) {
    return (
      <>
        <Header title="Giriş Yap" />
        <main className="dar">
          <p>
            <strong>{user.email}</strong> olarak giriş yaptınız.
          </p>
          <button type="button" className="buton" onClick={logout}>
            Çıkış yap
          </button>
        </main>
      </>
    );
  }

  return (
    <>
      <Header title="Giriş Yap" />
      <main className="dar">
        <form className="form" noValidate onSubmit={handleSubmit}>
          {serverError && (
            <p className="mesaj-kutusu hata" role="alert">
              {serverError}
            </p>
          )}

          <FormField id="email" label="E-posta" error={errors.email}>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              aria-invalid={errors.email ? true : undefined}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors((er) => ({ ...er, email: undefined }));
              }}
            />
          </FormField>

          <FormField id="password" label="Şifre" error={errors.password}>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              aria-invalid={errors.password ? true : undefined}
              onChange={(e) => {
                setPassword(e.target.value);
                setErrors((er) => ({ ...er, password: undefined }));
              }}
            />
          </FormField>

          <button type="submit" className="buton" disabled={submitting}>
            {submitting ? "Giriş yapılıyor…" : "Giriş yap"}
          </button>
        </form>

        <p className="form-linkleri">
          <Link to="/kayit">Hesabın yok mu? Kayıt ol</Link>
        </p>
      </main>
    </>
  );
}

export default LoginPage;
