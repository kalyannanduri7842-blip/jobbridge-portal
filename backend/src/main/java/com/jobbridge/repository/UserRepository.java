package com.jobbridge.repository;

import com.jobbridge.domain.entity.User;
import com.jobbridge.domain.enums.RoleName;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmailIgnoreCase(String email);
    boolean existsByEmailIgnoreCase(String email);
    List<User> findAllByRoleNameAndActiveTrue(RoleName roleName);
    List<User> findAllByRoleNameOrderByCreatedAtDesc(RoleName roleName);
}
