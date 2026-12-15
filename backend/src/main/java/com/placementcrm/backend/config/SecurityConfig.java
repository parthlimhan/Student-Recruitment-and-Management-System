
package com.placementcrm.backend.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .cors(Customizer.withDefaults())
            .csrf(csrf -> csrf.disable())
            .authorizeHttpRequests(auth -> auth

                // Allow browser CORS preflight requests
                .requestMatchers(HttpMethod.OPTIONS, "/**")
                .permitAll()

                // Allow Swagger documentation
                .requestMatchers(
                    "/swagger-ui/**",
                    "/swagger-ui.html",
                    "/v3/api-docs/**",
                    "/api-docs/**"
                ).permitAll()

                // Allow admin login without prior authentication
                .requestMatchers(
                    HttpMethod.POST,
                    "/admins/login"
                ).permitAll()

                // Public student login and registration
                .requestMatchers(
                    "/students/login",
                    "/students/register"
                ).permitAll()

                // Placement registration endpoint
                .requestMatchers(
                    "/students/*/placement/register"
                ).permitAll()

                // Student dashboard APIs
                .requestMatchers(
                    "/students/*",
                    "/students/*/educations",
                    "/students/*/certifications",
                    "/students/*/projects",
                    "/students/*/experiences"
                ).permitAll()

                // Student list (temporary development access)
                .requestMatchers(
                    HttpMethod.GET,
                    "/students"
                ).permitAll()

                // Application APIs (temporary development access)
                .requestMatchers(
                    "/applications/**"
                ).permitAll()

                // Interview APIs (temporary development access)
                .requestMatchers(
                    "/interviews/**"
                ).permitAll()

                // Jobs APIs (temporary development access)
                .requestMatchers(
                    "/jobs/**"
                ).permitAll()

                // Allow job application submission
                .requestMatchers(
                    HttpMethod.POST,
                    "/applications"
                ).permitAll()

                // Allow students to view their applications
                .requestMatchers(
                    HttpMethod.GET,
                    "/applications/student/*"
                ).permitAll()

                // All other endpoints require authentication
                .anyRequest().authenticated()
            )
            .httpBasic(Customizer.withDefaults());

        return http.build();
    }

    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration = new CorsConfiguration();

        configuration.setAllowedOrigins(
            List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
            List.of(
                "GET",
                "POST",
                "PUT",
                "DELETE",
                "OPTIONS"
            )
        );

        configuration.setAllowedHeaders(
            List.of(
                "Content-Type",
                "Authorization",
                "Accept"
            )
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
            new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
            "/**",
            configuration
        );

        return source;
    }
}
