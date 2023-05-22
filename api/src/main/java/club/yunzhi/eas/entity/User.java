package club.yunzhi.eas.entity;

import com.fasterxml.jackson.annotation.JsonView;
import org.springframework.security.crypto.password.PasswordEncoder;

import javax.persistence.*;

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

  @Column(nullable = false)
  @JsonView(IdentityJsonView.class)
  private short identity;

  public short getIdentity() {
    return identity;
  }

  public void setIdentity(short identity) {
    this.identity = identity;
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

}
