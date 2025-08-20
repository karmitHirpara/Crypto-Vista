package io.reflectoring.demo.repository;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.github.luben.zstd.Zstd;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import org.springframework.stereotype.Repository;
import redis.clients.jedis.Jedis;

import java.util.Base64;
import java.util.concurrent.TimeUnit;

@Repository
public class RedisRepository {

    private final Logger log = LoggerFactory.getLogger(RedisRepository.class);
    private final RedisTemplate<String, String> redisTemplate;

    private final ObjectMapper objectMapper;

    private final String split = ":";

    @Value("${spring.redis.host}")
    private String host;

    @Value("${spring.redis.port}")
    private Integer port;


    public RedisRepository(RedisConnectionFactory factory, ObjectMapper objectMapper){
        this.objectMapper = objectMapper;
        this.redisTemplate = new RedisTemplate<>();
        redisTemplate.setConnectionFactory(factory);
        redisTemplate.setKeySerializer(new StringRedisSerializer());
        redisTemplate.setValueSerializer(new StringRedisSerializer());
        redisTemplate.afterPropertiesSet();
    }

    public void set(String key, Object o, Long ttl){
        try{
            byte []data = objectMapper.writeValueAsBytes(o);
            byte []compressed = Zstd.compress(data);
            String value = data.length + split + Base64.getEncoder().encodeToString(compressed);
            redisTemplate.opsForValue().set(key, value, ttl, TimeUnit.SECONDS);
        }catch (Exception e){
            log.error(" Exception: " + e.getMessage());
//            e.getStackTrace();
        }
    }

    public <T> T get(String key){
        try{
            String value = redisTemplate.opsForValue().get(key);
            if(value == null){
                return null;
            }
            String parts[] = value.split(split);
            int originalSize = Integer.parseInt(parts[0]);

            byte []compressed = Base64.getDecoder().decode(parts[1]);
            byte []data = Zstd.decompress(compressed, originalSize);
            return objectMapper.readValue(data, new TypeReference<>() {});
        }catch (Exception e){
            log.error(" Exception: " + e.getMessage());
        }
        return null;
    }

    public boolean serverIsRun() {
        try {
            Jedis jedis = new Jedis(host, port);
            if (jedis.ping().equals("PONG")) {
                return true;
            }
        } catch (Exception e) {
            log.error("Jedis connection failed: {}", e.getMessage());
        }
        return false;
    }

    public boolean hasKey(String key){
        return redisTemplate.hasKey(key);
    }
}
