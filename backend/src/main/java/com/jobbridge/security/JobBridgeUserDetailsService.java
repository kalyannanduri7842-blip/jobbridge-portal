package com.jobbridge.security;

import com.jobbridge.repository.UserRepository;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
public class JobBridgeUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    public JobBridgeUserDetailsService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        return userRepository.findByEmailIgnoreCase(email)
            .map(JobBridgeUserDetails::new)
            .orElseThrow(() -> new UsernameNotFoundException("User not found: " + email));
    }
}
