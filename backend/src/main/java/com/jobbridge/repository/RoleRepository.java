package com.jobbridge.repository;

import com.jobbridge.domain.entity.RoleEntity;
import com.jobbridge.domain.enums.RoleName;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RoleRepository extends JpaRepository<RoleEntity, Long> {
    Optional<RoleEntity> findByName(RoleName name);
}
