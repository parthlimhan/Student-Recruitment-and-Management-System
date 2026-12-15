
package com.placementcrm.backend;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

public class PasswordGenerator {

    public static void main(String[] args) {

        BCryptPasswordEncoder encoder =
                new BCryptPasswordEncoder();

        String password = "parth123";

        String storedHash =
                "$2a$10$jlecYtEwdoZKHtnzvwVzGuF2mZ1NcqnFX0aS677NErS.kMz4VPFxe";

        boolean matches =
                encoder.matches(password, storedHash);

        System.out.println("Password matches: " + matches);
    }
}
