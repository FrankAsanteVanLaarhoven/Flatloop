package uk.flatloop.mobile;
import static org.junit.Assert.*;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.Test;
public class AssetTest {
 @Test public void bundledFilesMatchCurrentClient() throws Exception {
  for (String file : new String[]{"index.html","app.css","app.js","reply.html","reply.js"}) {
   assertArrayEquals(file + " differs. Run npm run sync.", Files.readAllBytes(Path.of("../../public",file)), Files.readAllBytes(Path.of("src/main/assets/public",file)));
  }
 }
}
