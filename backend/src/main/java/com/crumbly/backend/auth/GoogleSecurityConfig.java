package com.crumbly.backend.auth;

import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.oauth2.client.oidc.userinfo.OidcUserService;
import org.springframework.security.oauth2.client.registration.ClientRegistrationRepository;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.HttpStatusEntryPoint;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;

@Configuration
public class GoogleSecurityConfig {
    @Bean
    SecurityFilterChain securityFilterChain(
        HttpSecurity http,
        GoogleAccountService accounts,
        AdminMembers admins,
        AdminAuthorization adminOnly,
        ObjectProvider<PerfAuthenticationFilter> perfAuthentication,
        ObjectProvider<ClientRegistrationRepository> registrations,
        @Value("${crumbly.frontend-url:http://localhost:5173}") String frontendUrl
    ) {
        http.authorizeHttpRequests(requests -> requests
                .requestMatchers("/oauth2/**", "/login/oauth2/**", "/error").permitAll()
                .requestMatchers("/api/admin/**").access(adminOnly)
                .requestMatchers("/api/notifications", "/api/notifications/**").authenticated()
                .requestMatchers(HttpMethod.GET,
                    "/api/bakeries/**", "/api/courses/**", "/api/posts/**", "/api/images/**",
                    "/api/routes", "/api/users/**").permitAll()
                .anyRequest().authenticated())
            .exceptionHandling(errors -> errors
                .authenticationEntryPoint(new HttpStatusEntryPoint(HttpStatus.UNAUTHORIZED)))
            .logout(logout -> logout
                .logoutUrl("/api/auth/logout")
                .logoutSuccessHandler((request, response, authentication) ->
                    response.setStatus(HttpStatus.NO_CONTENT.value())));

        if (registrations.getIfAvailable() != null) {
            var google = new OidcUserService();
            http.oauth2Login(login -> login
                .userInfoEndpoint(info -> info.oidcUserService(request -> {
                    var user = google.loadUser(request);
                    accounts.registerIfNew(user);
                    admins.grantIfListed(user);
                    return user;
                }))
                .defaultSuccessUrl(frontendUrl + "/login", true)
                .failureUrl(frontendUrl + "/login?error=google"));
        }
        perfAuthentication.ifAvailable(filter -> http.addFilterBefore(filter, UsernamePasswordAuthenticationFilter.class));
        return http.build();
    }
}
