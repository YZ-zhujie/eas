package club.yunzhi.eas.entity;

import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.security.crypto.password.PasswordEncoder;

import javax.persistence.*;
import java.util.ArrayList;
import java.util.List;

/**
 * 用户
 */
@Entity
public class User {
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  protected Long id;


  @Column(nullable = false, length = 200)
  @JsonView(UsernameJsonView.class)
  private String username;

  /**
   * 密码加密
   */
  private static PasswordEncoder passwordEncoder;

  @JsonView(PasswordJsonView.class)
  private String password;

  @Column(nullable = false)
  @JsonView(NameJsonView.class)
  private String name;

  /**
   * 角色.
   */
  @ManyToMany(fetch = FetchType.EAGER)
  @JsonView(RolesJsonView.class)
  private List<Roles> roles = new ArrayList<>();

  public List<Roles> getRoles() {
    return roles;
  }

  public void setRoles(List<Roles> roles) {
    this.roles = roles;
  }

  public Long getId() {
    return id;
  }

  public void setId(Long id) {
    this.id = id;
  }

  public String getUsername() {
    return username;
  }

  public void setUsername(String username) {
    this.username = username;
  }

  public static PasswordEncoder getPasswordEncoder() {
    return passwordEncoder;
  }

  public static void setPasswordEncoder(PasswordEncoder passwordEncoder) {
    User.passwordEncoder = passwordEncoder;
  }

  public String getPassword() {
    return password;
  }

  public void setPassword(String password) {
    if (User.passwordEncoder == null) {
      throw new RuntimeException("未设置User实体的passwordEncoder，请调用set方法设置");
    }
    this.password = User.passwordEncoder.encode(password);
  }

  public String getName() {
    return name;
  }

  public void setName(String name) {
    this.name = name;
  }

  public interface UsernameJsonView {
  }

  public interface NameJsonView {
  }

  public interface IdentityJsonView {
  }

  private class PasswordJsonView {
  }

  public interface RolesJsonView {
  }

}
