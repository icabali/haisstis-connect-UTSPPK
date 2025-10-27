package com.haisstis.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {
    @Autowired
    private JwtTokenProvider tokenProvider;

    private static final String[] PUBLIC_ENDPOINTS = {
            "/api/auth/register",
            "/api/auth/login",
            "/api/program",
            "/swagger-ui.html",
            "/v3/api-docs",
            "/swagger-ui",
            "/swagger-resources"
    };

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        try {
            String requestPath = request.getRequestURI();
            logger.debug("[v0] Request path: " + requestPath);

            if (isPublicEndpoint(requestPath)) {
                logger.debug("[v0] Public endpoint detected, skipping JWT validation");
                filterChain.doFilter(request, response);
                return;
            }

            String jwt = getJwtFromRequest(request);
            logger.debug("[v0] JWT token present: " + (jwt != null));

            if (jwt != null && tokenProvider.validateToken(jwt)) {
                String email = tokenProvider.getEmailFromToken(jwt);
                String role = tokenProvider.getRoleFromToken(jwt);
                logger.debug("[v0] Token validated for user: " + email + " with role: " + role);

                List<SimpleGrantedAuthority> authorities = new ArrayList<>();
                if (role != null && !role.isEmpty()) {
                    authorities.add(new SimpleGrantedAuthority("ROLE_" + role.toUpperCase()));
                }

                UsernamePasswordAuthenticationToken authentication =
                        new UsernamePasswordAuthenticationToken(email, null, authorities);
                authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authentication);
                logger.debug("[v0] Authentication set in security context");
            } else {
                logger.warn("[v0] Invalid or missing JWT token for path: " + requestPath);
            }
        } catch (Exception ex) {
            logger.error("Could not set user authentication in security context", ex);
        }

        filterChain.doFilter(request, response);
    }

    private boolean isPublicEndpoint(String requestPath) {
        // Remove query parameters if any
        if (requestPath.contains("?")) {
            requestPath = requestPath.substring(0, requestPath.indexOf("?"));
        }

        for (String endpoint : PUBLIC_ENDPOINTS) {
            // Exact match
            if (requestPath.equals(endpoint)) {
                logger.debug("[v0] Exact match found for: " + endpoint);
                return true;
            }
            // Prefix match for paths like /api/program/123
            if (requestPath.startsWith(endpoint + "/")) {
                logger.debug("[v0] Prefix match found for: " + endpoint);
                return true;
            }
            // For swagger paths with wildcards
            if (endpoint.contains("swagger") && requestPath.contains("swagger")) {
                logger.debug("[v0] Swagger match found");
                return true;
            }
        }
        logger.debug("[v0] No public endpoint match found for: " + requestPath);
        return false;
    }

    private String getJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }
}
