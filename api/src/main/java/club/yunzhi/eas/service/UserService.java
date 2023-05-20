package club.yunzhi.eas.service;


import club.yunzhi.eas.entity.User;

public interface UserService {
  User getByUsername(String name);
}
