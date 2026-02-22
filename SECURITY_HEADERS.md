# Security Headers Configuration

This file provides recommended security headers for your Estate real estate template deployment. Implement these headers on your hosting platform for enhanced security.

## Recommended Headers

### 1. Content Security Policy (CSP)
Prevents XSS attacks and data injection:

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';
```

**Note:** Adjust the policy based on your specific third-party integrations.

### 2. X-Frame-Options
Prevents clickjacking attacks:

```
X-Frame-Options: DENY
```

### 3. X-Content-Type-Options
Prevents MIME type sniffing:

```
X-Content-Type-Options: nosniff
```

### 4. Referrer-Policy
Controls referrer information:

```
Referrer-Policy: strict-origin-when-cross-origin
```

### 5. Permissions-Policy
Restricts browser features:

```
Permissions-Policy: camera=(), microphone=(), geolocation=(self)
```

### 6. Strict-Transport-Security (HSTS)
Forces HTTPS connections:

```
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

### 7. X-XSS-Protection
Legacy XSS protection for older browsers:

```
X-XSS-Protection: 1; mode=block
```

## Implementation by Platform

### Netlify
Create `netlify.toml` in project root:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
    Permissions-Policy = "camera=(), microphone=(), geolocation=(self)"
    Strict-Transport-Security = "max-age=31536000; includeSubDomains; preload"
    Content-Security-Policy = "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';"
```

### Vercel
Create `vercel.json` in project root:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=(self)"
        },
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=31536000; includeSubDomains; preload"
        },
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';"
        }
      ]
    }
  ]
}
```

### Cloudflare Pages
Create `_headers` file in `public/` directory:

```
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  X-XSS-Protection: 1; mode=block
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(self)
  Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
  Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';
```

### Apache (.htaccess)
Add to `.htaccess` file:

```apache
<IfModule mod_headers.c>
  Header always set X-Frame-Options "DENY"
  Header always set X-Content-Type-Options "nosniff"
  Header always set X-XSS-Protection "1; mode=block"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=(self)"
  Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains; preload"
  Header always set Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';"
</IfModule>
```

### Nginx
Add to server block:

```nginx
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(self)" always;
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains; preload" always;
add_header Content-Security-Policy "default-src 'self'; script-src 'self' 'unsafe-inline' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self' https://www.google-analytics.com; frame-ancestors 'none';" always;
```

## Testing Security Headers

After implementation, test your security headers using:

1. **Mozilla Observatory**: https://observatory.mozilla.org/
2. **Security Headers**: https://securityheaders.com/
3. **SSL Labs**: https://www.ssllabs.com/ssltest/

## Additional Recommendations

1. **Enable HTTPS** on your domain
2. **Add to HSTS preload list**: https://hstspreload.org/
3. **Regular security audits** of dependencies: `npm audit`
4. **Keep dependencies updated**: `npm update`
5. **Monitor for vulnerabilities** in real-time

## CSP Nonce Support (Advanced)

For stricter CSP without 'unsafe-inline', implement nonces in Astro middleware. This requires server-side rendering (SSR).

## Notes

- CSP `'unsafe-inline'` is used for Tailwind and Google Analytics. Consider implementing nonces for production.
- Adjust CSP directives based on your specific third-party services.
- Test thoroughly after implementing headers to ensure functionality.

---

**Last Updated:** February 2026
