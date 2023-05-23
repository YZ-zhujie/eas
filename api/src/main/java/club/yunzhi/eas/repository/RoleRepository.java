package club.yunzhi.eas.repository;

import club.yunzhi.eas.entity.Roles;
import org.springframework.data.repository.CrudRepository;

/**
 * 角色.
 */
public interface RoleRepository extends CrudRepository<Roles, Long> {
}
