package club.yunzhi.eas.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import java.util.Objects;

/**
 * 角色.
 */
@Entity
public class Roles {
  /**
   * 用户角色.
   */
  public static Long ROLE_STUDENT = 0L;
  public static Long ROLE_TEACHER = 1L;
  public static Long ROLE_MANAGER = 2L;
  public static Long ROLE_ADMIN = 3L;

  @Id
  private Long id;

  @Column(nullable = false)
  private String name;

  @Column(nullable = false)
  private String value;

  private int weight;

  public Roles() {
  }

  public Roles(Long id) {
    this.id = id;
  }

  public Roles(Long id, String name, String value, int weight) {
    this.id = id;
    this.name = name;
    this.value = value;
    this.weight = weight;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public String getValue() {
    return value;
  }

  public void setValue(String value) {
    this.value = value;
  }

  public int getWeight() {
    return weight;
  }

  public void setWeight(int weight) {
    this.weight = weight;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }
    Roles role = (Roles) o;
    return Objects.equals(id, role.id);
  }

  @Override
  public int hashCode() {
    return Objects.hash(id);
  }
}
